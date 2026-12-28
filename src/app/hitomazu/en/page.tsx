"use client";

import { Box, Button, Flex, Heading, List, Stack, Text } from "@chakra-ui/react";
import NextImage from "next/image";
import NextLink from "next/link";
import { FaApple, FaLink } from "react-icons/fa";
import SectionCard from "../../components/section-card";
import MotionWrapper from "../../components/motionWrapper";
import FeatureSection from "../../components/feature-section";
import Footer from "../../components/footer";
import {
  APP_NAME,
  APP_SUBTITLE,
  PRICE_MONTHLY,
  PRICE_ONE_TIME,
  PRICE_YEARLY,
  STORE_LINK_URL,
  STORE_PAGE_URL,
} from "./store-listing";

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: APP_NAME,
  operatingSystem: "iOS",
  applicationCategory: "HealthApplication",
  description:
    "A screen time app that never blocks. It asks one question before you open the apps you choose, and counts the times you turned back.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: `Free for one watched app. Hitomazu Pro is ${PRICE_ONE_TIME} once, ${PRICE_YEARLY} a year, or ${PRICE_MONTHLY} a month in the US.`,
  },
  url: STORE_PAGE_URL,
  author: {
    "@type": "Person",
    name: "Naoyuki Masuda",
  },
};

function StoreButton() {
  return (
    <Button asChild size="md">
      <a href={STORE_LINK_URL} target="_blank" rel="noopener noreferrer">
        <FaApple />
        &nbsp;View on the App Store
      </a>
    </Button>
  );
}

export default function Page() {
  return (
    <MotionWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <SectionCard>
        <Flex direction={{ base: "column", sm: "row" }} gap={{ base: 5, sm: 8 }}>
          <Stack gap={5} flex="1" minW={0}>
            <Stack direction="row" align="center" gap="20px">
              <Box
                asChild
                boxSize="96px"
                borderRadius="22%"
                borderWidth="1px"
                borderColor="border"
              >
                <NextImage
                  src="/image/hitomazu-icon.png"
                  alt="Hitomazu app icon"
                  width={256}
                  height={256}
                  priority
                />
              </Box>
              <Stack gap={1}>
                <Heading as="h1" size="2xl">
                  Hitomazu
                </Heading>
                <Text>{APP_SUBTITLE}</Text>
              </Stack>
            </Stack>
            <Text>You opened it again without meaning to.</Text>
            <Text>
              Hitomazu puts one breath in front of the iPhone apps you choose.
              It doesn&rsquo;t block them. The pause screen always has an
              &ldquo;Open&rdquo; button.
            </Text>
            <Stack gap={2} align="flex-start">
              <StoreButton />
              <Text fontSize="sm" color="fg.muted">
                Free for one app. No ads, no account.
              </Text>
            </Stack>
            <Box>
              <Button asChild size="sm" variant="ghost">
                <NextLink href="/hitomazu" hrefLang="ja" lang="ja">
                  日本語
                </NextLink>
              </Button>
            </Box>
          </Stack>
          <Box
            asChild
            w="220px"
            h="auto"
            borderRadius="xl"
            alignSelf={{ base: "center", sm: "flex-start" }}
          >
            <NextImage
              src="/image/hitomazu-en-01.png"
              alt="Hitomazu pause screen asking “What are you here for?” with the answers “Just because” and “On purpose”"
              width={369}
              height={800}
              priority
            />
          </Box>
        </Flex>
      </SectionCard>

      <SectionCard>
        <FeatureSection
          title="One question before you open"
          image="/image/hitomazu-en-02.png"
          alt="Hitomazu second screen asking “Still want to open it?” with the buttons “Not now” and “Open”"
        >
          <Text>
            When you go to open a watched app, it asks just one thing:
            &ldquo;What are you here for?&rdquo; You answer &ldquo;On
            purpose&rdquo; or &ldquo;Just because.&rdquo;
          </Text>
          <Text>
            Choosing &ldquo;Just because&rdquo; is not held against you. It asks
            once more, &ldquo;Still want to open it?&rdquo;, and after that it is
            your call.
          </Text>
        </FeatureSection>
      </SectionCard>

      <SectionCard>
        <FeatureSection title="For moments like these">
          <List.Root ps={5} gap={2}>
            <List.Item>
              You picked up your phone to look something up and ended up in a
              feed
            </List.Item>
            <List.Item>You meant to watch one short video</List.Item>
            <List.Item>
              You reach for your phone after getting into bed
            </List.Item>
            <List.Item>
              You tried a strict app blocker and it felt like too much
            </List.Item>
          </List.Root>
        </FeatureSection>
      </SectionCard>

      <SectionCard>
        <FeatureSection
          title="It counts the times you turned back"
          image="/image/hitomazu-en-03.png"
          alt="Hitomazu Look back screen: “This week you paused 34 times, and turned back 19 times.”"
        >
          <Text>
            Two numbers are recorded: how often you paused, and how often you
            turned back. Instead of confronting you with the hours you failed to
            cut, it keeps the moments where you stopped.
          </Text>
          <Text>
            It also shows when those moments happened, such as late at night, as
            plain facts. What to do about it is yours to decide.
          </Text>
        </FeatureSection>
      </SectionCard>

      <SectionCard>
        <FeatureSection
          title="No streaks to keep"
          image="/image/hitomazu-en-04.png"
          alt="Hitomazu grid of the days you turned back, in shades of one color"
        >
          <Text>
            The days you turned back appear as a quiet grid in shades of one
            color. A day without color can simply be a day you didn&rsquo;t
            reach for your phone.
          </Text>
          <Text>
            There are no streaks, no badges, and no comparison with last week.
          </Text>
        </FeatureSection>
      </SectionCard>

      <SectionCard>
        <FeatureSection title="It will never block">
          <Text>
            Hard blocks and forced locks are not missing features. Leaving them
            out is a written rule of the design, because bans invite pushback
            and punishment turns into self-blame.
          </Text>
          <Text>
            This is not an app for making you stop. It is an app for helping you
            notice.
          </Text>
        </FeatureSection>
      </SectionCard>

      <SectionCard>
        <FeatureSection
          title="There is no server"
          image="/image/hitomazu-en-06.png"
          alt="Hitomazu Settings screen listing what the app does not have"
        >
          <Text>
            The apps you pick and the records of them stay on your device. There
            is no developer server to receive them. No account, no ads, no
            analytics.
          </Text>
          <Text>
            Even with iCloud sync on, the only place they go is your own iCloud.
          </Text>
        </FeatureSection>
      </SectionCard>

      <SectionCard>
        <FeatureSection
          title="Free, and Pro"
          image="/image/hitomazu-en-05.png"
          alt="Hitomazu Watching screen with social, video, games, and a Safari site"
        >
          <Text>
            <b>Free</b> covers one watched app, with your full history, iCloud
            sync, and Home Screen widgets. Start with the one app you open
            &ldquo;just because&rdquo; most often.
          </Text>
          <Text>
            <b>Hitomazu Pro</b> adds:
          </Text>
          <List.Root ps={5} gap={2}>
            <List.Item>As many watched apps as you like</List.Item>
            <List.Item>
              Promises by time of day (&ldquo;After 10 PM, ask again even when I
              have a reason&rdquo;)
            </List.Item>
            <List.Item>The question in your own words</List.Item>
            <List.Item>
              A pause before websites you pick (Safari only)
            </List.Item>
            <List.Item>
              Question ideas from Apple Intelligence, on your device (on
              supported devices)
            </List.Item>
          </List.Root>
          <Text>
            {PRICE_ONE_TIME} once, {PRICE_YEARLY} a year, or {PRICE_MONTHLY} a
            month.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            US App Store prices. Prices in other countries are shown in the App
            Store. If a subscription ends, watching goes back to the first app
            you added; your settings are kept and come back when you resume.
          </Text>
        </FeatureSection>
      </SectionCard>

      <SectionCard>
        <Stack gap={4}>
          <Text>
            &ldquo;Hitomazu&rdquo; (<span lang="ja">ひとまず</span>) is an
            everyday Japanese word meaning &ldquo;for now&rdquo; or &ldquo;first
            of all.&rdquo; The app is that small moment before deciding.
          </Text>
          <Box>
            <StoreButton />
          </Box>
          <Box>
            <Button asChild size="sm" variant="ghost">
              <NextLink href="/hitomazu/privacy#en">
                <FaLink />
                &nbsp;Privacy Policy
              </NextLink>
            </Button>
          </Box>
        </Stack>
      </SectionCard>
      <Footer locale="en" />
    </MotionWrapper>
  );
}
