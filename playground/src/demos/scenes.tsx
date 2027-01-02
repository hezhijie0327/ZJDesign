import {
  AgendaCard,
  Button,
  EventCard,
  GuideCard,
  ProfileCard,
  ReceiptCard,
  RecipeCard,
  WeatherCard,
} from "@hezhijie0327/zjdesign";
import { CloudSun, Droplets, Sun, Wind } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  agendaCardDocData,
  entityCardDocData,
  eventCardDocData,
  guideCardDocData,
  profileCardDocData,
  receiptCardDocData,
  recipeCardDocData,
  weatherCardDocData,
} from "./docs/docsDScenesDocData.ts";
import {
  agendaCardDocExamples,
  entityCardDocExamples,
  eventCardDocExamples,
  guideCardDocExamples,
  profileCardDocExamples,
  receiptCardDocExamples,
  recipeCardDocExamples,
  weatherCardDocExamples,
} from "./docs/docsDScenesExamples.tsx";
import { DemoCard } from "./shared.tsx";

export function EventCardDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <EventCard
          day="24"
          description={t("demo.scenes.eventDesc")}
          meta={t("demo.scenes.eventMeta")}
          month="DEC"
          title={t("demo.scenes.eventTitle")}
        />
        <EventCard day="07" month="JAN" title={t("demo.scenes.eventTitle2")} />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={eventCardDocData} examples={eventCardDocExamples} playground={playground} />;
}

export function ProfileCardDemo() {
  const { t } = useT();
  const [following, setFollowing] = useState(false);
  const playground = (
    <DemoCard>
      <div className="max-w-sm">
        <ProfileCard
          actions={
            <Button aria-pressed={following} onClick={() => setFollowing((v) => !v)} size="sm" variant="primary">
              {t("demo.scenes.profileFollow")}
            </Button>
          }
          bio={t("demo.scenes.profileBio")}
          headline={t("demo.scenes.profileHeadline")}
          name={t("demo.scenes.profileName")}
          stats={[
            { label: t("demo.scenes.statPosts"), value: 128 },
            { label: t("demo.scenes.statStars"), value: "4.2k" },
          ]}
        />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={profileCardDocData} examples={profileCardDocExamples} playground={playground} />;
}

export function ReceiptCardDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="max-w-sm">
        <ReceiptCard
          lines={[
            { label: t("demo.scenes.receiptRun"), value: "¥1.20" },
            { label: t("demo.scenes.receiptEmbed"), value: "¥0.08" },
            { label: t("demo.scenes.receiptCache"), muted: true, value: "−¥0.12" },
          ]}
          meta={t("demo.scenes.receiptMeta")}
          stamp={
            <span className="paper-postmark grid size-16 place-items-center rounded-full font-mono text-micro font-medium tracking-widest text-ink-2">
              PAID
            </span>
          }
          title={t("demo.scenes.receiptTitle")}
          total="¥1.16"
          totalLabel={t("demo.scenes.receiptTotal")}
        />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={receiptCardDocData} examples={receiptCardDocExamples} playground={playground} />;
}

export function RecipeCardDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <RecipeCard
          ingredients={t("demo.scenes.recipeIngs").split("、")}
          minutes={25}
          servings={2}
          tag={t("demo.scenes.recipeTag")}
          title={t("demo.scenes.recipeTitle")}
        />
        <RecipeCard minutes={40} servings={4} title={t("demo.scenes.recipeTitle2")} />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={recipeCardDocData} examples={recipeCardDocExamples} playground={playground} />;
}

export function WeatherCardDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <WeatherCard
          condition={t("demo.scenes.weatherCond")}
          details={[
            { icon: <Droplets className="size-3.5" />, label: t("demo.scenes.weatherHum"), value: "62%" },
            { icon: <Wind className="size-3.5" />, label: t("demo.scenes.weatherWind"), value: "12 km/h" },
          ]}
          icon={<Sun />}
          place={t("demo.scenes.weatherPlace")}
          temperature="18°"
        />
        <WeatherCard
          condition={t("demo.scenes.weatherCond2")}
          details={[
            { icon: <Droplets className="size-3.5" />, label: t("demo.scenes.weatherHum"), value: "28%" },
            { icon: <Wind className="size-3.5" />, label: t("demo.scenes.weatherWind"), value: "24 km/h" },
          ]}
          icon={<CloudSun />}
          place={t("demo.scenes.weatherPlace2")}
          temperature="9°"
        />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={weatherCardDocData} examples={weatherCardDocExamples} playground={playground} />;
}

export function AgendaCardDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="max-w-lg">
        <AgendaCard
          slots={[
            { past: true, time: "09:00", title: t("demo.scenes.agenda1") },
            { active: true, time: "10:00", title: t("demo.scenes.agenda2"), description: t("demo.scenes.agenda2Desc") },
            { time: "11:30", title: t("demo.scenes.agenda3") },
          ]}
          title={t("demo.scenes.agendaTitle")}
        />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={agendaCardDocData} examples={agendaCardDocExamples} playground={playground} />;
}

export function GuideCardDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="max-w-lg">
        <GuideCard
          lead={t("demo.scenes.guideLead")}
          steps={[t("demo.scenes.guide1"), t("demo.scenes.guide2"), t("demo.scenes.guide3")]}
          title={t("demo.scenes.guideTitle")}
        />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={guideCardDocData} examples={guideCardDocExamples} playground={playground} />;
}

export function EntityCardDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="max-w-md">
        <ProfileCard
          align="start"
          bio={t("demo.scenes.entitySummary")}
          chips={["est. 2025", t("demo.scenes.entityAttr2"), t("demo.scenes.entityAttr3")]}
          headline={t("demo.scenes.entityKind")}
          name={t("demo.scenes.entityName")}
        />
      </div>
    </DemoCard>
  );

  return <DemoDoc data={entityCardDocData} examples={entityCardDocExamples} playground={playground} />;
}
