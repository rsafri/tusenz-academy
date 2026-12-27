import React, { useEffect, useState } from 'react';
import {
  BackHandler,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { EntitlementProvider } from './src/billing/EntitlementContext';
import { PaywallModal } from './src/components/PaywallModal';
import { FormulasScreen } from './src/screens/FormulasScreen';
import { LearnScreen } from './src/screens/LearnScreen';
import { PracticeScreen } from './src/screens/PracticeScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { TopicDetailScreen } from './src/screens/TopicDetailScreen';
import { ProgressProvider } from './src/storage/ProgressContext';
import { COLORS, SPACING } from './src/theme/tokens';
import { Topic } from './src/types/curriculum';

type TabKey = 'learn' | 'formulas' | 'practice' | 'profile';

const TABS: {
  key: TabKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
}[] = [
  { key: 'learn', label: 'Learn', icon: 'book-outline', activeIcon: 'book' },
  {
    key: 'formulas',
    label: 'Formulas',
    icon: 'calculator-outline',
    activeIcon: 'calculator',
  },
  {
    key: 'practice',
    label: 'Practice',
    icon: 'checkmark-done-outline',
    activeIcon: 'checkmark-done',
  },
  {
    key: 'profile',
    label: 'Profile',
    icon: 'person-outline',
    activeIcon: 'person',
  },
];

const AppShell: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('learn');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [practiceTopic, setPracticeTopic] = useState<Topic | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (selectedTopic) {
          setSelectedTopic(null);
          return true;
        }
        if (activeTab !== 'learn') {
          setActiveTab('learn');
          return true;
        }
        return false;
      }
    );

    return () => subscription.remove();
  }, [selectedTopic, activeTab]);

  const handlePracticeFromTopic = (topic: Topic) => {
    setSelectedTopic(null);
    setPracticeTopic(topic);
    setActiveTab('practice');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <View style={styles.frame}>
        <View style={styles.screenArea}>
          {selectedTopic ? (
            <TopicDetailScreen
              topic={selectedTopic}
              onBack={() => setSelectedTopic(null)}
              onPracticeTopic={handlePracticeFromTopic}
            />
          ) : activeTab === 'learn' ? (
            <LearnScreen onOpenTopic={setSelectedTopic} />
          ) : activeTab === 'formulas' ? (
            <FormulasScreen />
          ) : activeTab === 'practice' ? (
            <PracticeScreen
              initialTopic={practiceTopic}
              onClearInitialTopic={() => setPracticeTopic(null)}
            />
          ) : (
            <ProfileScreen onOpenTopic={setSelectedTopic} />
          )}
        </View>

        {!selectedTopic ? (
          <View style={styles.tabBar}>
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActiveTab(tab.key)}
                  style={styles.tabItem}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                >
                  <Ionicons
                    name={active ? tab.activeIcon : tab.icon}
                    size={22}
                    color={active ? COLORS.teal : COLORS.textMuted}
                  />
                  <Text
                    style={[styles.tabLabel, active && styles.tabLabelActive]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>

      <PaywallModal />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <EntitlementProvider>
        <ProgressProvider>
          <AppShell />
        </ProgressProvider>
      </EntitlementProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  frame: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 520 : undefined,
    alignSelf: 'center',
    backgroundColor: COLORS.bg,
    ...(Platform.OS === 'web'
      ? {
          borderLeftWidth: 1,
          borderRightWidth: 1,
          borderColor: COLORS.border,
        }
      : {}),
  },
  screenArea: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.sm,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  tabLabelActive: {
    color: COLORS.tealDark,
    fontWeight: '800',
  },
});
