import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { loadAdoptionStats } from '../utils/adoption';
import { publishAdoptionStats } from './publish-adoption-stats';

const s3 = new S3Client({});

export async function handler(): Promise<void> {
  await publishAdoptionStats(loadAdoptionStats, async (json) => {
    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.STATS_BUCKET_NAME,
        Key: process.env.STATS_OBJECT_KEY,
        Body: json,
        ContentType: 'application/json',
        // CloudFront would otherwise keep it for its 24 hour default
        CacheControl: 'public, max-age=3600',
      }),
    );
  });
}
