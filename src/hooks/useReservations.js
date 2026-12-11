import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

// 1. 상담 목록 및 CRUD 커스텀 훅
export function useReservations() {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchReservations = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error: fetchError } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setReservations(data || [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchReservations()
  }, [fetchReservations])

  const createReservation = async (formData) => {
    const payload = {
      student_name: formData.student_name.trim(),
      grade: formData.grade.trim(),
      date: formData.date,
      time: formData.time,
      phone: formData.phone.trim(),
      note: formData.note.trim(),
      status: formData.status || '대기',
      privacy_agreed: true,
      privacy_agreed_at: new Date().toISOString(),
    }

    const { data, error: insertError } = await supabase
      .from('reservations')
      .insert([payload])
      .select()
      .single()

    if (insertError) throw new Error(insertError.message)
    setReservations((prev) => [data, ...prev])
    return data
  }

  const updateReservation = async (id, updates) => {
    const { data, error: updateError } = await supabase
      .from('reservations')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (updateError) throw new Error(updateError.message)
    setReservations((prev) =>
      prev.map((item) => (String(item.id) === String(id) ? data : item))
    )
    return data
  }

  const deleteReservation = async (id) => {
    const { error: deleteError } = await supabase
      .from('reservations')
      .delete()
      .eq('id', id)

    if (deleteError) throw new Error(deleteError.message)
    setReservations((prev) => prev.filter((item) => String(item.id) !== String(id)))
  }

  return {
    reservations,
    loading,
    error,
    refetch: fetchReservations,
    createReservation,
    updateReservation,
    deleteReservation,
  }
}

// 2. 상담 상세 단건 조회 커스텀 훅
export function useReservationDetail(id) {
  const [reservation, setReservation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDetail = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError(null)
    const { data, error: fetchError } = await supabase
      .from('reservations')
      .select('*')
      .eq('id', id)
      .single()

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setReservation(data)
    }
    setLoading(false)
  }, [id])

  useEffect(() => {
    fetchDetail()
  }, [fetchDetail])

  return { reservation, setReservation, loading, error, refetch: fetchDetail }
}