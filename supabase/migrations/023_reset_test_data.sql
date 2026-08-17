-- ============================================================================
-- Migration 023: Reset Test & Operational Data
-- Platform: TilawatakLilAlam (تلاوتك للعالم)
-- Description: Safely purges all operational testing data (reciters, recitations,
--              likes, listens, submissions, announcements, competitions, test honors,
--              notifications, visitor profiles, and storage test objects) while
--              strictly preserving the system architecture, admin accounts,
--              reward definitions, storage buckets, views, RPCs, and RLS policies.
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE 'Starting safe reset of test data for TilawatakLilAlam platform...';
END $$;

-- Transactional Data Reset Execution
BEGIN;

-- 1. Purge Reciter Assigned Honors (Child of reciters and reward_definitions)
-- NOTE: reward_definitions (system badge catalog) is strictly PRESERVED.
DELETE FROM public.reciter_honors;

-- 2. Purge Likes (Child of recitations)
DELETE FROM public.likes;

-- 3. Purge Listen Events (Child of recitations)
DELETE FROM public.listen_events;

-- 4. Purge Featured Reciter Highlights (Child of reciters)
DELETE FROM public.featured_reciters;

-- 5. Purge Recitations (Child of reciters)
DELETE FROM public.recitations;

-- 6. Purge Recitation Submissions
DELETE FROM public.recitation_submissions;

-- 7. Purge Reciters Directory
DELETE FROM public.reciters;

-- 8. Purge Announcements
DELETE FROM public.announcements;

-- 9. Purge Competitions
DELETE FROM public.competitions;

-- 10. Purge Notifications (Admin alerts, user in-app notifications, and broadcasts)
DELETE FROM public.admin_notifications;
DELETE FROM public.broadcast_notifications;
DELETE FROM public.user_notifications;

-- 11. Purge Temporary Visitor / User Device Profiles
-- NOTE: admin_profiles and auth.users are strictly PRESERVED and untouched.
DELETE FROM public.user_profiles;

-- 12. Purge Test Storage Media Files from all operational buckets
-- NOTE: storage.buckets definitions and storage RLS policies are strictly PRESERVED.
DELETE FROM storage.objects
WHERE bucket_id IN (
    'profile-images',
    'recitation-audio',
    'recitation-covers',
    'submission-audio',
    'submission-images',
    'announcement-images',
    'competition-images'
);

COMMIT;

-- Verification Notice
DO $$
DECLARE
    v_reciters_count INT;
    v_recitations_count INT;
    v_likes_count INT;
    v_listens_count INT;
    v_submissions_count INT;
    v_admins_count INT;
    v_reward_defs_count INT;
BEGIN
    SELECT COUNT(*) INTO v_reciters_count FROM public.reciters;
    SELECT COUNT(*) INTO v_recitations_count FROM public.recitations;
    SELECT COUNT(*) INTO v_likes_count FROM public.likes;
    SELECT COUNT(*) INTO v_listens_count FROM public.listen_events;
    SELECT COUNT(*) INTO v_submissions_count FROM public.recitation_submissions;
    SELECT COUNT(*) INTO v_admins_count FROM public.admin_profiles;
    SELECT COUNT(*) INTO v_reward_defs_count FROM public.reward_definitions;

    RAISE NOTICE '====================================================';
    RAISE NOTICE 'RESET COMPLETE VERIFICATION:';
    RAISE NOTICE 'Reciters Count: % (Expected: 0)', v_reciters_count;
    RAISE NOTICE 'Recitations Count: % (Expected: 0)', v_recitations_count;
    RAISE NOTICE 'Likes Count: % (Expected: 0)', v_likes_count;
    RAISE NOTICE 'Listen Events Count: % (Expected: 0)', v_listens_count;
    RAISE NOTICE 'Submissions Count: % (Expected: 0)', v_submissions_count;
    RAISE NOTICE 'Preserved Admin Profiles Count: % (Intact)', v_admins_count;
    RAISE NOTICE 'Preserved Reward Definitions Count: % (Intact)', v_reward_defs_count;
    RAISE NOTICE '====================================================';
END $$;
