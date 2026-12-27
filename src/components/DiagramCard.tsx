import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Image, ImageSource } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';

export interface DiagramCardProps {
  /** Remote HTTPS URL or inline offline data URI (e.g. data:image/svg+xml;base64,...). */
  diagramUrl?: string;
  /** Optional bundled local asset (e.g. require('../../assets/...')) or expo-image ImageSource. */
  diagramSource?: ImageSource | number;
  caption?: string;
  aspectRatio?: number;
  maxHeight?: number;
  /** When true, completely hides the card if loading fails (e.g. offline before first load). */
  hideOnError?: boolean;
  /** Visual surface theme to match light cards or dark navy banners. */
  variant?: 'light' | 'dark';
  style?: StyleProp<ViewStyle>;
}

export const DiagramCard: React.FC<DiagramCardProps> = ({
  diagramUrl,
  diagramSource,
  caption,
  aspectRatio = 16 / 10,
  maxHeight = 220,
  hideOnError = false,
  variant = 'light',
  style,
}) => {
  const trimmedUrl = diagramUrl?.trim();
  const hasSource = Boolean(diagramSource || trimmedUrl);
  const isInlineDataUri = Boolean(trimmedUrl?.startsWith('data:'));
  const isOfflineSource = Boolean(diagramSource || isInlineDataUri);
  const sourceKey =
    typeof diagramSource === 'number'
      ? `asset-${diagramSource}`
      : trimmedUrl ?? 'custom-source';

  const [loadState, setLoadState] = useState<{
    key: string;
    isLoading: boolean;
    hasError: boolean;
  }>({
    key: sourceKey,
    isLoading: !isOfflineSource,
    hasError: false,
  });
  const [retryCount, setRetryCount] = useState(0);

  if (!hasSource) {
    return null;
  }

  const stateMatchesCurrent = loadState.key === `${sourceKey}-${retryCount}`;
  const isLoading = stateMatchesCurrent ? loadState.isLoading : !isOfflineSource;
  const hasError = stateMatchesCurrent ? loadState.hasError : false;

  if (hasError && hideOnError) {
    return null;
  }

  const isDark = variant === 'dark';
  const resolvedSource: ImageSource | number =
    diagramSource ?? { uri: trimmedUrl as string };
  const currentKey = `${sourceKey}-${retryCount}`;

  if (hasError) {
    return (
      <View
        style={[
          styles.fallbackCard,
          isDark ? styles.fallbackCardDark : styles.fallbackCardLight,
          style,
        ]}
      >
        <Ionicons
          name="cloud-offline-outline"
          size={18}
          color={isDark ? '#CBD5E1' : COLORS.textMuted}
        />
        <View style={styles.fallbackTextWrap}>
          <Text
            style={[
              styles.fallbackTitle,
              isDark ? styles.fallbackTitleDark : styles.fallbackTitleLight,
            ]}
          >
            {isOfflineSource
              ? 'Unable to render diagram'
              : 'Diagram unavailable offline'}
          </Text>
          <Text
            style={[
              styles.fallbackSub,
              isDark ? styles.fallbackSubDark : styles.fallbackSubLight,
            ]}
          >
            {isOfflineSource
              ? 'Tap retry to reload this bundled diagram.'
              : 'Connect once to cache this diagram on your device.'}
          </Text>
        </View>
        <Pressable
          onPress={() => setRetryCount((c) => c + 1)}
          style={({ pressed }) => [
            styles.retryBtn,
            isDark ? styles.retryBtnDark : styles.retryBtnLight,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Retry loading diagram"
        >
          <Ionicons
            name="refresh"
            size={14}
            color={isDark ? '#FFFFFF' : COLORS.tealDark}
          />
          <Text
            style={[
              styles.retryText,
              isDark ? styles.retryTextDark : styles.retryTextLight,
            ]}
          >
            Retry
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.card,
        isDark ? styles.cardDark : styles.cardLight,
        style,
      ]}
    >
      <View
        style={[
          styles.imageStage,
          isDark ? styles.imageStageDark : styles.imageStageLight,
          { aspectRatio, maxHeight },
        ]}
      >
        <Image
          key={currentKey}
          source={resolvedSource}
          style={styles.image}
          cachePolicy={isOfflineSource ? 'memory' : 'disk'}
          contentFit="contain"
          transition={
            isOfflineSource ? 0 : { duration: 200, skipOnCacheHit: 'all' }
          }
          accessibilityLabel={caption || 'Mathematical diagram'}
          onLoadStart={() => {
            if (!isOfflineSource) {
              setLoadState({
                key: currentKey,
                isLoading: true,
                hasError: false,
              });
            }
          }}
          onLoad={() => {
            setLoadState({
              key: currentKey,
              isLoading: false,
              hasError: false,
            });
          }}
          onError={() => {
            setLoadState({
              key: currentKey,
              isLoading: false,
              hasError: true,
            });
          }}
        />

        {isLoading ? (
          <View
            style={[
              styles.loadingOverlay,
              isDark ? styles.loadingOverlayDark : styles.loadingOverlayLight,
            ]}
          >
            <ActivityIndicator
              size="small"
              color={isDark ? '#5EEAD4' : COLORS.teal}
            />
            <Text
              style={[
                styles.loadingText,
                isDark ? styles.loadingTextDark : styles.loadingTextLight,
              ]}
            >
              Loading diagram…
            </Text>
          </View>
        ) : null}
      </View>

      {caption ? (
        <View
          style={[
            styles.captionBar,
            isDark ? styles.captionBarDark : styles.captionBarLight,
          ]}
        >
          <Ionicons
            name="image-outline"
            size={13}
            color={isDark ? '#99F6E4' : COLORS.tealDark}
          />
          <Text
            style={[
              styles.captionText,
              isDark ? styles.captionTextDark : styles.captionTextLight,
            ]}
          >
            {caption}
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardLight: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  cardDark: {
    backgroundColor: COLORS.navyLight,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  imageStage: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  imageStageLight: {
    backgroundColor: COLORS.surfaceAlt,
  },
  imageStageDark: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  loadingOverlayLight: {
    backgroundColor: COLORS.surfaceAlt,
  },
  loadingOverlayDark: {
    backgroundColor: COLORS.navyLight,
  },
  loadingText: {
    fontSize: 12,
    fontWeight: '600',
  },
  loadingTextLight: {
    color: COLORS.textMuted,
  },
  loadingTextDark: {
    color: '#CBD5E1',
  },
  captionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
  },
  captionBarLight: {
    backgroundColor: COLORS.surface,
    borderTopColor: COLORS.border,
  },
  captionBarDark: {
    backgroundColor: 'rgba(9,75,60,0.45)',
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  captionText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  },
  captionTextLight: {
    color: COLORS.textSecondary,
  },
  captionTextDark: {
    color: '#E2E8F0',
  },
  fallbackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  fallbackCardLight: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.border,
  },
  fallbackCardDark: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderColor: 'rgba(255,255,255,0.18)',
  },
  fallbackTextWrap: {
    flex: 1,
    gap: 1,
  },
  fallbackTitle: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  fallbackTitleLight: {
    color: COLORS.textSecondary,
  },
  fallbackTitleDark: {
    color: '#FFFFFF',
  },
  fallbackSub: {
    fontSize: 11.5,
    lineHeight: 15,
  },
  fallbackSubLight: {
    color: COLORS.textMuted,
  },
  fallbackSubDark: {
    color: '#CBD5E1',
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  retryBtnLight: {
    backgroundColor: COLORS.tealSoft,
  },
  retryBtnDark: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  retryText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  retryTextLight: {
    color: COLORS.tealDark,
  },
  retryTextDark: {
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.85,
  },
});
