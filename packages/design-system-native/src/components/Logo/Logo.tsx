import { StyleSheet, View } from 'react-native';
import { ScaledText as Text } from '../../text/FontScale';
import Svg, { Circle, Rect } from 'react-native-svg';
import { colors, fontFamily } from '../../tokens/tokens';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  /** `ink` for the wordmark on light ground (default); `sign` for white on a dark surface. */
  tone?: 'ink' | 'sign';
  /** Hide the wordmark and show only the mark. */
  markOnly?: boolean;
}

const dims = { sm: { mark: 26, text: 17 }, md: { mark: 32, text: 20 }, lg: { mark: 44, text: 28 } } as const;

/** The mark: a rounded evergreen tile holding a mint circle. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" accessibilityElementsHidden importantForAccessibility="no">
      <Rect x={0} y={0} width={32} height={32} rx={9} fill={colors.primary} />
      <Circle cx={16} cy={16} r={6} fill={colors.areaFrontdesk} />
    </Svg>
  );
}

/** The mark and the "CareConnect" wordmark in Figtree semibold, sentence case. */
export function Logo({ size = 'md', tone = 'ink', markOnly }: LogoProps) {
  const d = dims[size];
  return (
    <View style={styles.logo} accessible accessibilityRole="image" accessibilityLabel="CareConnect">
      <LogoMark size={d.mark} />
      {markOnly ? null : (
        <Text
          style={[
            styles.word,
            {
              fontSize: d.text,
              letterSpacing: -d.text * 0.02,
              color: tone === 'sign' ? colors.signText : colors.text,
            },
          ]}
          allowFontScaling={false}
        >
          CareConnect
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  word: { fontFamily: fontFamily.bodySemibold, includeFontPadding: false },
});
