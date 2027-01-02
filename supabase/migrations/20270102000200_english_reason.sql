-- 오답 까닭에 '영어 문장을 이해하지 못해서'를 더한다.
-- '문제를 잘못 읽어서'(부주의)와 나눠야 영어 때문인지 개념 때문인지 학생이 직접 말할 수 있다.
alter table public.mistake_reasons
  drop constraint mistake_reasons_reason_check,
  add constraint mistake_reasons_reason_check
    check (reason in ('english', 'concept', 'misread', 'careless', 'time', 'guess'));
