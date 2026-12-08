import { channel as hzcChannel, manifest as hzcManifest } from '../data/audio/hzc-manifest.ts';
import { channel as hoeChannel, manifest as hoeManifest } from '../data/audio/hoe-manifest.ts';
import { channel as desfreeChannel, manifest as desfreeManifest } from '../data/audio/des-free-manifest.ts'
import { channel as toolmakersChannel, manifest as toolmakersManifest } from '../data/audio/toolmaker-manifest.ts'
import { generateFeed, type Manifest, type PodcastChannel } from '../podcast.ts';

interface Podcasts {
	channel: PodcastChannel;
	manifest: Manifest[];
    bucket: string;
}

//TODO this should live in a seperate file, eventually a db or a lock file in a bucket?
const MANIFEST: Podcasts[] = [
	{
		channel: hzcChannel,
		manifest: hzcManifest,
        bucket: ""
	},
	{
		channel: hoeChannel,
		manifest: hoeManifest,
		bucket: "" 
	},
	{
		channel: desfreeChannel,
		manifest: desfreeManifest,
		bucket: "" 
	},
	{
		channel: toolmakersChannel,
		manifest: toolmakersManifest,
		bucket: "" 
	},
];

await Promise.all(MANIFEST.map((cast) => generateFeed(cast.channel, cast.manifest, cast.bucket)));
