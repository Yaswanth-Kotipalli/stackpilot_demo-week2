import { supabase } from './supabase'

export async function getPipelines() {
  const { data, error } = await supabase
    .from('pipelines')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data
}

export async function createPipeline(payload) {
  const { data, error } = await supabase
    .from('pipelines')
    .insert(payload)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function updatePipeline(id, payload) {
  const { data, error } = await supabase
    .from('pipelines')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function deletePipeline(id) {
  const { error } = await supabase
    .from('pipelines')
    .delete()
    .eq('id', id)
  if (error) throw new Error(error.message)
}
