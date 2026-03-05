'use server'

import { supabase } from "./supabase"
import { revalidatePath } from "next/cache"

export async function addCategory(formData: FormData) {
    const nombre = formData.get('nombre') as string
    const tipo = formData.get('tipo') as string
    const icono = formData.get('icono') as string
    const color = formData.get('color') as string

    if (!nombre) return { error: 'El nombre es obligatorio' }

    const { error } = await supabase.from('categorias').insert({
        nombre,
        tipo,
        icono: icono || '💸',
        color: color || '#3b82f6'
    })

    if (error) return { error: error.message }

    revalidatePath('/settings/categories')
    revalidatePath('/')
    return { success: true }
}

export async function deleteCategory(id: string) {
    const { error } = await supabase.from('categorias').delete().eq('id', id)

    if (error) return { error: error.message }

    revalidatePath('/settings/categories')
    revalidatePath('/')
    revalidatePath('/dashboard')
    return { success: true }
}

export async function addPaymentMethod(formData: FormData) {
    const nombre = formData.get('nombre') as string
    const tipo = formData.get('tipo') as string

    if (!nombre) return { error: 'El nombre es obligatorio' }

    const { error } = await supabase.from('metodos_pago').insert({
        nombre,
        tipo
    })

    if (error) return { error: error.message }

    revalidatePath('/settings/payment-methods')
    revalidatePath('/')
    return { success: true }
}

export async function deletePaymentMethod(id: string) {
    const { error } = await supabase.from('metodos_pago').delete().eq('id', id)

    if (error) return { error: error.message }

    revalidatePath('/settings/payment-methods')
    revalidatePath('/')
    return { success: true }
}
