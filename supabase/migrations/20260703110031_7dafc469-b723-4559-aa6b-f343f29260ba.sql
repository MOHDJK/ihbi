REVOKE ALL ON FUNCTION public.decrement_course_seat(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.decrement_course_seat(uuid) FROM anon;
REVOKE ALL ON FUNCTION public.decrement_course_seat(uuid) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.decrement_course_seat(uuid) TO service_role;

REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM anon;
REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM authenticated;