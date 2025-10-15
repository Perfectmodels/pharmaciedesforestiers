import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env';

if (!env.supabaseUrl || !env.supabaseServiceRole) {
  // eslint-disable-next-line no-console
  console.warn('Supabase env not set. Storage features are disabled.');
}

export const supabase = env.supabaseUrl && env.supabaseServiceRole
  ? createClient(env.supabaseUrl, env.supabaseServiceRole)
  : undefined as any;

const BUCKET = 'patient-files';

export async function ensureBucket(): Promise<void> {
  if (!supabase) return;
  const { data: buckets } = await supabase.storage.listBuckets();
  const exists = buckets?.some((b: any) => b.name === BUCKET);
  if (!exists) {
    await supabase.storage.createBucket(BUCKET, {
      public: false,
      fileSizeLimit: 50 * 1024 * 1024,
    });
  }
}

export async function uploadPatientFile(patientId: string, filename: string, buffer: Buffer, contentType?: string): Promise<string> {
  if (!supabase) throw new Error('Supabase not configured');
  const path = `${patientId}/${Date.now()}-${filename}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, buffer, {
    contentType: contentType || 'application/octet-stream',
    upsert: false,
  });
  if (error) throw error;
  return path;
}

export async function createSignedUrl(path: string, expiresInSeconds = 3600): Promise<string> {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, expiresInSeconds);
  if (error) throw error;
  return data.signedUrl;
}

export async function listPatientFiles(patientId: string): Promise<string[]> {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.storage.from(BUCKET).list(patientId);
  if (error) throw error;
  return (data || []).map((f: any) => `${patientId}/${f.name}`);
}
