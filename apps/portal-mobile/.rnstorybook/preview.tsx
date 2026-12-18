import type { Preview } from '@storybook/react-native';
import { colors } from '@careconnect/design-system-native';
import { View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const preview: Preview = {
  decorators: [
    (Story, { parameters }) => (
      <SafeAreaProvider>
        {parameters.layout === 'fullscreen' ? (
          // Screens shown under a navigation header in the app skip the top
          // inset; supply it here so no story renders under the status bar.
          // The native safe-area view measures real overlap, so screens that
          // pad themselves aren't inset twice.
          <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
            <Story />
          </SafeAreaView>
        ) : (
          // Padded canvas keeps component stories clear of the status bar.
          <View style={{ flex: 1, padding: 16, paddingTop: 64, backgroundColor: colors.bg }}>
            <Story />
          </View>
        )}
      </SafeAreaProvider>
    ),
  ],
};

export default preview;
