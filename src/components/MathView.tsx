import React, { useEffect, useMemo, useState } from 'react';
import {
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import katex from 'katex';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { COLORS } from '../theme/tokens';
import { KATEX_CDN_CSS_URL, KATEX_LAYOUT_CSS } from '../utils/katexStyles';

export interface MathViewProps {
  /** LaTeX expression to render with KaTeX (e.g. "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"). */
  latex?: string;
  /** Plain-text expression shown when latex is absent, on web, or if rendering fails. */
  fallbackText?: string;
  /** Renders in display mode (centred/larger fractions & limits) when true, inline when false. */
  displayMode?: boolean;
  /** Foreground text color matching app COLORS tokens. */
  color?: string;
  /** Background color behind the formula inside the WebView. */
  backgroundColor?: string;
  /** Base font size in px for math rendering. */
  fontSize?: number;
  /** Horizontal alignment of the equation. */
  align?: 'left' | 'center';
  /** Minimum height in px before auto-sizing completes. */
  minHeight?: number;
  style?: StyleProp<ViewStyle>;
  fallbackStyle?: StyleProp<TextStyle>;
}

const MAX_AUTO_HEIGHT = 280;

function sanitizeCssValue(value: string, fallback: string): string {
  return /^[#a-zA-Z0-9(),.%\s-]+$/.test(value) ? value : fallback;
}

function buildKatexHtml(params: {
  renderedMarkup: string;
  color: string;
  backgroundColor: string;
  fontSize: number;
  align: 'left' | 'center';
}): string {
  const safeColor = sanitizeCssValue(params.color, COLORS.navy);
  const safeBg = sanitizeCssValue(params.backgroundColor, 'transparent');
  const safeFontSize = Math.max(11, Math.min(28, Math.round(params.fontSize)));
  const flexAlign = params.align === 'center' ? 'center' : 'flex-start';
  const originX = params.align === 'center' ? 'center' : 'left';

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<style>
${KATEX_LAYOUT_CSS}
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  background: ${safeBg};
  color: ${safeColor};
  overflow: hidden;
  -webkit-text-size-adjust: 100%;
}
#stage {
  width: 100%;
  display: flex;
  justify-content: ${flexAlign};
  align-items: center;
  padding: 2px 0;
  overflow: hidden;
}
#math-root {
  display: inline-block;
  font-size: ${safeFontSize}px;
  line-height: 1.25;
  color: ${safeColor};
  transform-origin: ${originX} top;
  white-space: nowrap;
}
.katex-display {
  margin: 0 !important;
  text-align: ${params.align} !important;
}
.katex {
  font-size: 1.05em;
  color: ${safeColor};
}
</style>
</head>
<body>
<div id="stage"><div id="math-root">${params.renderedMarkup}</div></div>
<script>
(function () {
  var lastHeight = 0;
  function fitAndMeasure() {
    var stage = document.getElementById('stage');
    var root = document.getElementById('math-root');
    if (!stage || !root) return;

    root.style.transform = 'none';
    stage.style.height = 'auto';

    var availableWidth = stage.clientWidth || window.innerWidth || 0;
    var naturalWidth = root.scrollWidth || root.getBoundingClientRect().width;
    var naturalHeight = root.getBoundingClientRect().height;

    var scale = 1;
    if (availableWidth > 0 && naturalWidth > availableWidth) {
      scale = Math.max(0.68, availableWidth / naturalWidth);
      root.style.transform = 'scale(' + scale.toFixed(4) + ')';
    }

    var scaledHeight = Math.ceil(naturalHeight * scale) + 6;
    stage.style.height = scaledHeight + 'px';

    if (scaledHeight > 0 && Math.abs(scaledHeight - lastHeight) >= 1) {
      lastHeight = scaledHeight;
      if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'math-height',
          height: scaledHeight
        }));
      }
    }
  }

  fitAndMeasure();
  if (window.requestAnimationFrame) {
    window.requestAnimationFrame(fitAndMeasure);
  }
  window.addEventListener('load', fitAndMeasure);
  window.addEventListener('resize', fitAndMeasure);

  if (typeof ResizeObserver !== 'undefined') {
    var ro = new ResizeObserver(fitAndMeasure);
    var stageEl = document.getElementById('stage');
    if (stageEl) ro.observe(stageEl);
  }

  // Non-blocking font enhancement when online (offline layout already renders immediately)
  setTimeout(function () {
    try {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = ${JSON.stringify(KATEX_CDN_CSS_URL)};
      link.onload = function () {
        fitAndMeasure();
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(fitAndMeasure);
        }
      };
      document.head.appendChild(link);
    } catch (e) {}
  }, 0);
})();
</script>
</body>
</html>`;
}

let webKatexInjected = false;

function ensureWebKatexStyles(): void {
  if (webKatexInjected || Platform.OS !== 'web') return;
  const doc = (globalThis as { document?: any }).document;
  if (!doc?.head) return;
  webKatexInjected = true;

  if (!doc.getElementById('tusenz-katex-layout')) {
    const styleEl = doc.createElement('style');
    styleEl.id = 'tusenz-katex-layout';
    styleEl.textContent = `${KATEX_LAYOUT_CSS}\n.tusenz-math-web .katex-display{margin:0!important;}\n.tusenz-math-web .katex{font-size:1.05em;}`;
    doc.head.appendChild(styleEl);
  }

  if (!doc.getElementById('tusenz-katex-cdn')) {
    const linkEl = doc.createElement('link');
    linkEl.id = 'tusenz-katex-cdn';
    linkEl.rel = 'stylesheet';
    linkEl.href = KATEX_CDN_CSS_URL;
    doc.head.appendChild(linkEl);
  }
}

export const MathView: React.FC<MathViewProps> = ({
  latex,
  fallbackText,
  displayMode = true,
  color = COLORS.navy,
  backgroundColor = 'transparent',
  fontSize = 16,
  align = 'left',
  minHeight,
  style,
  fallbackStyle,
}) => {
  const trimmedLatex = latex?.trim();
  const baseMinHeight =
    minHeight ?? Math.round(fontSize * (displayMode ? 2.4 : 1.7));
  const [webViewHeight, setWebViewHeight] = useState(baseMinHeight);
  const [renderFailed, setRenderFailed] = useState(false);

  useEffect(() => {
    setRenderFailed(false);
    setWebViewHeight(baseMinHeight);
  }, [trimmedLatex, displayMode, fontSize, baseMinHeight]);

  useEffect(() => {
    if (Platform.OS === 'web' && trimmedLatex) {
      ensureWebKatexStyles();
    }
  }, [trimmedLatex]);

  const renderedMarkup = useMemo(() => {
    if (!trimmedLatex) {
      return null;
    }
    try {
      return katex.renderToString(trimmedLatex, {
        displayMode,
        throwOnError: false,
        output: 'html',
        strict: 'ignore',
      });
    } catch {
      return null;
    }
  }, [trimmedLatex, displayMode]);

  const html = useMemo(() => {
    if (!renderedMarkup || Platform.OS === 'web') return null;
    return buildKatexHtml({
      renderedMarkup,
      color,
      backgroundColor,
      fontSize,
      align,
    });
  }, [renderedMarkup, color, backgroundColor, fontSize, align]);

  // On web, render KaTeX HTML directly without react-native-webview (falling back to plain text if unavailable)
  if (Platform.OS === 'web' && trimmedLatex && renderedMarkup && !renderFailed) {
    return (
      <View
        style={[styles.webInlineWrap, style]}
        accessible
        accessibilityLabel={fallbackText ?? trimmedLatex}
      >
        {React.createElement('div', {
          className: 'tusenz-math-web',
          style: {
            color,
            fontSize,
            lineHeight: 1.4,
            textAlign: align,
            overflowX: 'auto',
            overflowY: 'hidden',
            width: '100%',
            padding: '6px 0',
          },
          dangerouslySetInnerHTML: { __html: renderedMarkup },
        })}
      </View>
    );
  }

  // Clean fallback when latex is not provided, on web without markup, or if KaTeX/WebView fails
  if (!trimmedLatex || Platform.OS === 'web' || !html || renderFailed) {
    const textToDisplay = fallbackText ?? trimmedLatex ?? '';
    if (!textToDisplay) return null;

    return (
      <View style={[styles.fallbackWrap, style]}>
        <Text
          style={[
            styles.fallbackText,
            {
              color,
              fontSize,
              textAlign: align,
            },
            fallbackStyle,
          ]}
        >
          {textToDisplay}
        </Text>
      </View>
    );
  }

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const payload = JSON.parse(event.nativeEvent.data) as {
        type?: string;
        height?: number;
      };
      if (
        payload.type === 'math-height' &&
        typeof payload.height === 'number' &&
        Number.isFinite(payload.height)
      ) {
        const clamped = Math.max(
          baseMinHeight,
          Math.min(MAX_AUTO_HEIGHT, Math.ceil(payload.height))
        );
        setWebViewHeight((prev) => (Math.abs(prev - clamped) >= 1 ? clamped : prev));
      }
    } catch {
      // Ignore malformed messages
    }
  };

  return (
    <View
      style={[styles.webViewContainer, { height: webViewHeight }, style]}
      pointerEvents="none"
      accessible
      accessibilityLabel={fallbackText ?? trimmedLatex}
    >
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        onMessage={handleMessage}
        onError={() => setRenderFailed(true)}
        javaScriptEnabled
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scalesPageToFit={false}
        automaticallyAdjustContentInsets={false}
        setBuiltInZoomControls={false}
        setDisplayZoomControls={false}
        style={[styles.webView, { height: webViewHeight }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  webInlineWrap: {
    width: '100%',
  },
  fallbackWrap: {
    width: '100%',
  },
  fallbackText: {
    fontWeight: '800',
    lineHeight: 24,
  },
  webViewContainer: {
    width: '100%',
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  webView: {
    width: '100%',
    backgroundColor: 'transparent',
  },
});
