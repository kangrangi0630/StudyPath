-- 해설 번역 저장 (translate-explanation Edge Function이 service_role로 호출)
-- 그 언어가 아직 없고, 번역하는 동안 영어 해설이 바뀌지 않았을 때만 넣는다.
-- 언어 하나만 더하므로 동시에 만든 다른 언어를 지우지 않는다. 저장된 최종 값을 돌려준다.
create function public.save_explanation_translation(
  p_question_id uuid,
  p_language text,
  p_source text,
  p_text text
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_result jsonb;
begin
  if p_language is null or p_language not in ('ko', 'zh-Hans', 'ja', 'vi') then
    raise exception 'unsupported language' using errcode = '22023';
  end if;
  if coalesce(btrim(p_text), '') = '' or char_length(p_text) > 6000 then
    raise exception 'bad translation' using errcode = '22023';
  end if;
  update public.question_keys
     set explanations_i18n = explanations_i18n
         || jsonb_build_object(p_language, jsonb_build_object('text', p_text, 'reviewed', false))
   where question_id = p_question_id
     and explanation = p_source
     and not (explanations_i18n ? p_language);
  select explanations_i18n -> p_language into v_result
    from public.question_keys
   where question_id = p_question_id and explanation = p_source;
  return v_result;
end;
$$;

revoke all on function public.save_explanation_translation(uuid, text, text, text)
  from public, anon, authenticated;
grant execute on function public.save_explanation_translation(uuid, text, text, text)
  to service_role;
