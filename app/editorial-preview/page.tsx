import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import {
  BandDetails,
  CroppedTitle,
  IndexGrid,
  SplitThumbs,
  StackedName,
  StatementBlock,
  StudioIntro,
  TitleBehind,
} from '@/components/Editorial';
import { toneVars } from '@/components/tones';
import { photos as ph } from '@/content/photos';
import { getProject, projectMeta } from '@/content/projects';
import type { Project, Section } from '@/content/types';

/* TEMPORARY preview of the editorial components with real project data.
   Delete once they are wired into content/projects.ts. */
export const metadata: Metadata = { title: 'Editorial preview', robots: { index: false, follow: false } };

type Of<T extends Section['type']> = Extract<Section, { type: T }>;
const get = (slug: string) => getProject(slug)!;
const sec = <T extends Section['type']>(p: Project, type: T) =>
  p.page!.sections.filter((s) => s.type === type) as Of<T>[];
const story = (p: Project) => (sec(p, 'story')[0]?.text ?? '');
const overview = (p: Project) => sec(p, 'overview')[0];
const materials = (p: Project) => (sec(p, 'materials')[0]?.items ?? []).map((m) => m.name);
const rooms = (p: Project) => sec(p, 'room').filter((r) => /^\d/.test(r.label)).map((r) => r.label.replace(/^\d+ — /, ''));
const marks = (p: Project, topRight: string) => ({ topLeft: 'Interior Design', topRight, signature: p.name });

function Tones({ p, id, children }: { p: Project; id: string; children: ReactNode }) {
  return (
    <div id={id} style={{ display: 'contents', ...(toneVars(p) as CSSProperties) }}>
      {children}
    </div>
  );
}

export default function EditorialPreview() {
  const mc = get('modern-classic');
  const sw = get('stone-and-water');
  const sl = get('soft-light');
  const ws = get('warm-shadow');
  const cb = get('charcoal-and-brass');
  const ss = get('sunny-side');
  const qd = get('quiet-drape');
  const gl = get('garden-light');

  return (
    <>
      <Tones p={mc} id="c1">
        <StudioIntro
          marks={{ signature: mc.name }}
          name={mc.name}
          index={[`${mc.category} · ${mc.year}`, ...rooms(mc)]}
          text={story(mc)}
          note={overview(mc).lede}
          photos={[ph.modernClassicGameRoom, ph.modernClassicBathrooms]}
          meta={`${projectMeta(mc)} · ${mc.year}`}
        />
      </Tones>

      <Tones p={sw} id="c2">
        <CroppedTitle
          marks={marks(sw, 'Primary bath')}
          word={sw.name}
          kicker="Details"
          photo={ph.stoneAndWaterPrimaryBath2}
          facts={overview(sw).facts}
          text={story(sw)}
          aside={rooms(sw)}
        />
      </Tones>

      <Tones p={sl} id="c3">
        <IndexGrid
          marks={marks(sl, 'Rooms')}
          title="Rooms"
          sub="Gallery · Bath · Bedroom"
          text={story(sl)}
          items={[
            { label: 'Kitchen', note: 'Walnut and a plaster hood', photo: ph.softLightKitchen },
            { label: 'Living Room', note: 'A marble fireplace wall', photo: ph.softLightLivingRoom },
            { label: 'Gallery', note: 'A beamed window seat', photo: ph.softLightGallery },
            { label: 'Primary Bath', note: 'Tub and marble shower', photo: ph.softLightPrimaryBath },
            { label: 'Bedroom', note: 'Oak shelving', photo: ph.softLightBedroom },
            { label: 'Bedroom', note: 'A window seat over the trees', photo: ph.softLightBedroom2 },
          ]}
        />
      </Tones>

      <Tones p={ws} id="c4">
        <BandDetails
          marks={{ signature: ws.name }}
          index={[ws.name, ...rooms(ws)]}
          photo={ph.warmShadowMaterialLibrary}
          kicker={ws.year}
          headline={['A dark timber core', 'inside a bright, quiet office.']}
          facts={[...overview(ws).facts, { label: 'Materials', value: materials(ws).slice(0, 3).join(', ') }]}
          text={story(ws)}
        />
      </Tones>

      <Tones p={cb} id="c5">
        <SplitThumbs
          marks={marks(cb, 'Living room')}
          photo={ph.charcoalAndBrassLivingRoom}
          thumbs={[ph.charcoalAndBrassStudy, ph.charcoalAndBrassPrimaryBath, ph.charcoalAndBrassGuestBath, ph.charcoalAndBrassHallBath]}
          title={['Charcoal', '& Brass']}
          kicker="Kitchen · San Mateo"
          inset={ph.charcoalAndBrassKitchen}
          text={story(cb)}
        />
      </Tones>

      <Tones p={ss} id="c6">
        <TitleBehind
          marks={marks(ss, 'Restaurant · 2026')}
          word={ss.name}
          photo={ph.sunnySideEntry}
          kicker="The idea"
          text={story(ss)}
          listLabel="Materials"
          list={materials(ss)}
        />
      </Tones>

      <Tones p={qd} id="c7">
        <StatementBlock
          marks={marks(qd, 'Event space')}
          statement={story(qd)}
          text={overview(qd).body[0]}
          photo={ph.quietDrapeConsultation}
          facts={overview(qd).facts}
          listLabel="Materials"
          list={materials(qd)}
          feature={ph.quietDrapeEventSpace}
          block="deep"
        />
      </Tones>

      <Tones p={gl} id="c8">
        <StackedName
          marks={marks(gl, 'Primary bedroom')}
          lines={['Garden', 'Light', 'San Jose']}
          year={gl.year}
          inset={ph.gardenLightKitchen2}
          photo={ph.gardenLightPrimaryBedroom}
          list={rooms(gl)}
          note={story(gl)}
        />
      </Tones>
    </>
  );
}
