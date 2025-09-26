"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { transactionSchema, type TransactionFormData } from "@/lib/validations"

export async function createTransaction(formData: TransactionFormData) {
  const supabase = await createClient()

  // Get the current user
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) {
    redirect('/login')
  }

  // Validate the form data
  const validatedFields = transactionSchema.safeParse(formData)
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { amount, description, category, type, date } = validatedFields.data

  // Insert the transaction
  const { error } = await supabase
    .from('transactions')
    .insert({
      amount,
      description,
      category,
      type,
      date,
      user_id: user.id,
    })

  if (error) {
    return {
      message: 'Failed to create transaction',
    }
  }

  revalidatePath('/')
  revalidatePath('/transactions')
  redirect('/transactions')
}

export async function updateTransaction(id: string, formData: TransactionFormData) {
  const supabase = await createClient()

  // Get the current user
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) {
    redirect('/login')
  }

  // Validate the form data
  const validatedFields = transactionSchema.safeParse(formData)
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { amount, description, category, type, date } = validatedFields.data

  // Update the transaction
  const { error } = await supabase
    .from('transactions')
    .update({
      amount,
      description,
      category,
      type,
      date,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    return {
      message: 'Failed to update transaction',
    }
  }

  revalidatePath('/')
  revalidatePath('/transactions')
  redirect('/transactions')
}

export async function deleteTransaction(id: string) {
  const supabase = await createClient()

  // Get the current user
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) {
    redirect('/login')
  }

  // Delete the transaction
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    return {
      message: 'Failed to delete transaction',
    }
  }

  revalidatePath('/')
  revalidatePath('/transactions')
}
