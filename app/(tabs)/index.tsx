import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#1a1710', dark: '#0a0a08' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }
    >
      {/* ── HERO TITLE ── */}
      <ThemedView style={styles.titleContainer}>
        <ThemedView style={styles.titleTextGroup}>
          <ThemedText style={styles.brandLabel}>WEARER — SS 2026</ThemedText>
          <ThemedText style={styles.heroName}>Adesola Tomisin!</ThemedText>
        </ThemedView>
        <HelloWave />
      </ThemedView>

      {/* ── GOLD DIVIDER ── */}
      <ThemedView style={styles.goldDivider} />

      {/* ── STEP 1 ── */}
      <ThemedView style={styles.stepContainer}>
        <ThemedView style={styles.stepHeader}>
          <ThemedText style={styles.stepNumber}>01</ThemedText>
          <ThemedText type="subtitle" style={styles.stepTitle}>Try It</ThemedText>
        </ThemedView>
        <ThemedText style={styles.stepBody}>
          Edit{' '}
          <ThemedText type="defaultSemiBold" style={styles.highlight}>
            app/(tabs)/index.tsx
          </ThemedText>{' '}
          to see changes.{'\n'}Press{' '}
          <ThemedText type="defaultSemiBold" style={styles.highlight}>
            {Platform.select({ ios: 'cmd + d', android: 'cmd + m', web: 'F12' })}
          </ThemedText>{' '}
          to open developer tools.
        </ThemedText>
      </ThemedView>

      {/* ── STEP 2 ── */}
      <ThemedView style={styles.stepContainer}>
        <ThemedView style={styles.stepHeader}>
          <ThemedText style={styles.stepNumber}>02</ThemedText>
          <ThemedText type="subtitle" style={styles.stepTitle}>Explore</ThemedText>
        </ThemedView>

        <Link href="/(tabs)/explore" style={styles.linkTrigger}>
          <ThemedView style={styles.linkTriggerInner}>
            <ThemedText style={styles.linkTriggerText}>Go to Explore</ThemedText>
            <ThemedText style={styles.linkArrow}>→</ThemedText>
          </ThemedView>
        </Link>

        <ThemedText style={styles.stepBody}>
          Tap the Explore tab to learn more about what's included in this starter app.
        </ThemedText>
      </ThemedView>

      {/* ── STEP 3 ── */}
      <ThemedView style={styles.stepContainer}>
        <ThemedView style={styles.stepHeader}>
          <ThemedText style={styles.stepNumber}>03</ThemedText>
          <ThemedText type="subtitle" style={styles.stepTitle}>Get a Fresh Start</ThemedText>
        </ThemedView>
        <ThemedText style={styles.stepBody}>
          When you're ready, run{' '}
          <ThemedText type="defaultSemiBold" style={styles.highlight}>
            npm run reset-project
          </ThemedText>{' '}
          to get a fresh{' '}
          <ThemedText type="defaultSemiBold" style={styles.highlight}>
            app
          </ThemedText>{' '}
          directory. This will move the current{' '}
          <ThemedText type="defaultSemiBold" style={styles.highlight}>
            app
          </ThemedText>{' '}
          to{' '}
          <ThemedText type="defaultSemiBold" style={styles.highlight}>
            app-example
          </ThemedText>
          .
        </ThemedText>
      </ThemedView>

      {/* ── FOOTER BADGE ── */}
      <ThemedView style={styles.footerBadge}>
        <ThemedText style={styles.footerText}>WEARER BRAND.IO — 2026</ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const GOLD = '#c9a84c';
const GOLD_DIM = 'rgba(201,168,76,0.15)';
const GOLD_BORDER = 'rgba(201,168,76,0.25)';

const styles = StyleSheet.create({
  /* ── Parallax logo ── */
  reactLogo: {
    height: 170,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },

  /* ── Title block ── */
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    paddingTop: 8,
    paddingBottom: 4,
    gap: 8,
  },
  titleTextGroup: {
    flexDirection: 'column',
    gap: 4,
  },
  brandLabel: {
    fontSize: 9,
    letterSpacing: 3,
    textTransform: 'uppercase',
    color: GOLD,
    fontWeight: '300',
  },
  heroName: {
    fontSize: 28,
    fontWeight: '300',
    letterSpacing: 1,
    color: '#f5f0e8',
  },

  /* ── Gold rule ── */
  goldDivider: {
    height: 1,
    backgroundColor: GOLD_BORDER,
    marginVertical: 16,
    marginHorizontal: 4,
  },

  /* ── Step blocks ── */
  stepContainer: {
    gap: 10,
    marginBottom: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: GOLD_DIM,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepNumber: {
    fontSize: 11,
    fontWeight: '300',
    letterSpacing: 2,
    color: GOLD,
    opacity: 0.7,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 1,
    color: '#f5f0e8',
  },
  stepBody: {
    fontSize: 13,
    lineHeight: 22,
    color: 'rgba(245,240,232,0.6)',
    fontWeight: '300',
  },
  highlight: {
    color: GOLD,
    fontWeight: '500',
  },

  /* ── Link trigger ── */
  linkTrigger: {
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: 'rgba(201,168,76,0.08)',
    marginBottom: 8,
  },
  linkTriggerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  linkTriggerText: {
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: GOLD,
    fontWeight: '400',
  },
  linkArrow: {
    fontSize: 16,
    color: GOLD,
  },

  /* ── Footer badge ── */
  footerBadge: {
    marginTop: 8,
    marginBottom: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: GOLD_BORDER,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 9,
    letterSpacing: 4,
    textTransform: 'uppercase',
    color: 'rgba(201,168,76,0.4)',
    fontWeight: '300',
  },
});