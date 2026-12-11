import { useState } from 'react'
import Button from './Button'
import Input from './Input'

export default function InquiryForm({ initialValues, onSubmit, submitLabel = '저장하기' }) {
  const [form, setForm] = useState({
    student_name: initialValues?.student_name || '',
    grade: initialValues?.grade || '',
    date: initialValues?.date || '',
    time: initialValues?.time || '',
    phone: initialValues?.phone || '',
    status: initialValues?.status || '대기',
    note: initialValues?.note || '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.student_name.trim()) nextErrors.student_name = '학생 이름을 입력해 주세요.'
    if (!form.grade.trim()) nextErrors.grade = '학년을 입력해 주세요. (예: 중등부, 고1)'
    if (!form.phone.trim()) nextErrors.phone = '연락처를 입력해 주세요.'
    if (!form.date) nextErrors.date = '희망 상담 날짜를 선택해 주세요.'
    return nextErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    try {
      await onSubmit(form)
    } catch (err) {
      setSubmitError(err.message || '요청 처리 중 오류가 발생했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
      {submitError && (
        <div style={{ padding: '12px', marginBottom: '16px', backgroundColor: '#fef2f2', color: '#991b1b', borderRadius: '6px', fontSize: '14px' }}>
          ⚠️ 저장 실패: {submitError}
        </div>
      )}

      <Input
        label="학생명"
        name="student_name"
        value={form.student_name}
        onChange={handleChange}
        placeholder="예: 김민준"
        error={errors.student_name}
        required
      />
      <Input
        label="학년"
        name="grade"
        value={form.grade}
        onChange={handleChange}
        placeholder="예: 중등부, 중2, 고1"
        error={errors.grade}
        required
      />
      <Input
        label="연락처"
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="예: 010-1234-5678"
        error={errors.phone}
        required
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <Input
          label="희망 날짜"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          error={errors.date}
          required
        />
        <Input
          label="희망 시간"
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>
          진행 상태
        </label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' }}
        >
          <option value="대기">대기</option>
          <option value="확정">확정</option>
          <option value="상담완료">상담완료</option>
          <option value="취소">취소</option>
        </select>
      </div>

      <Input
        label="문의 및 상담 메모"
        name="note"
        value={form.note}
        onChange={handleChange}
        placeholder="상담 희망 과목, 성적 상황, 특이사항 등을 입력하세요."
        multiline
      />

      <Button type="submit" disabled={submitting} style={{ width: '100%', padding: '12px' }}>
        {submitting ? '저장 중입니다...' : submitLabel}
      </Button>
    </form>
  )
}