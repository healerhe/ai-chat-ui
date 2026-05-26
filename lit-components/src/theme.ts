export type ThemeName = 'light' | 'dark';

export interface LitThemeConfig {
  colorPrimary?: string;
  colorText?: string;
  colorBg?: string;
  colorBorder?: string;
  aiColorText?: string;
  aiColorMuted?: string;
  aiColorBorder?: string;
  aiColorUserBg?: string;
  aiColorUserText?: string;
  aiColorAssistantBg?: string;
  aiColorInputBg?: string;
  aiColorInputFocus?: string;
  aiColorBtnBg?: string;
  aiColorBtnHover?: string;
  aiColorBtnDisabled?: string;
  aiPanelBorder?: string;
  aiPanelBg?: string;
  aiPanelShadow?: string;
  aiPanelHeaderBorder?: string;
  aiPanelTitle?: string;
  aiPanelBtnBorder?: string;
  aiPanelBtnText?: string;
  aiPanelBtnHoverBg?: string;
  aiPanelBodyBg?: string;
  aiPanelMediaBg?: string;
  aiActionBtnBorder?: string;
  aiActionBtnBg?: string;
  aiActionBtnText?: string;
  aiActionBtnHoverBg?: string;
  aiActionBtnHoverBorder?: string;
  aiActionBtnHoverText?: string;
  aiSenderSurfaceBg?: string;
  aiSenderSurfaceBorder?: string;
  aiSenderSurfaceShadow?: string;
  aiSenderIconBg?: string;
  aiSenderJumpShadow?: string;
  aiSenderJumpHoverShadow?: string;
  aiSenderInputDisabled?: string;
  aiSenderSendText?: string;
  aiSenderLoadingBorderBase?: string;
  aiSenderLoadingBorderActive?: string;
  aiSenderLoadingPulseGlow?: string;
  aiSenderLoadingRingShadow?: string;
  aiSenderLoadingTrail?: string;
  aiSenderLoadingDuration?: string;
  aiSenderLoadingDirection?: string;
  aiWelcomeText?: string;
  aiWelcomeDesc?: string;
  aiWelcomePromptText?: string;
  aiWelcomeHeroBg?: string;
  aiWelcomeHeroBorder?: string;
  aiWelcomeHeroShadow?: string;
  aiWelcomeHeroOverlay?: string;
  aiWelcomeTitleGradient?: string;
  aiWelcomeTitleShadow?: string;
  aiWelcomePromptBorder?: string;
  aiWelcomePromptBg?: string;
  aiWelcomePromptShadow?: string;
  aiWelcomePromptHoverBorder?: string;
  aiWelcomePromptHoverShadow?: string;
  aiWelcomeLogoShadow?: string;
  aiMessagesScrollbarThumb?: string;
  aiMessagesScrollbarThumbBorder?: string;
  aiMessagesScrollbarThumbInset?: string;
  aiMessagesScrollbarThumbHover?: string;
  aiMessagesScrollbarThumbHoverShadow?: string;
  aiMessagesCodeBg?: string;
  aiMessagesInlineCodeBg?: string;
  aiPanelHeaderBg?: string;
  aiPanelPlaceholderBg?: string;
}

const STORAGE_KEY = 'sm-lit-theme';

const KEY_TO_VAR: Record<keyof LitThemeConfig, string> = {
  colorPrimary: '--sm-color-primary',
  colorText: '--sm-color-text',
  colorBg: '--sm-color-bg',
  colorBorder: '--sm-color-border',
  aiColorText: '--sm-ai-color-text',
  aiColorMuted: '--sm-ai-color-muted',
  aiColorBorder: '--sm-ai-color-border',
  aiColorUserBg: '--sm-ai-color-user-bg',
  aiColorUserText: '--sm-ai-color-user-text',
  aiColorAssistantBg: '--sm-ai-color-assistant-bg',
  aiColorInputBg: '--sm-ai-color-input-bg',
  aiColorInputFocus: '--sm-ai-color-input-focus',
  aiColorBtnBg: '--sm-ai-color-btn-bg',
  aiColorBtnHover: '--sm-ai-color-btn-hover',
  aiColorBtnDisabled: '--sm-ai-color-btn-disabled',
  aiPanelBorder: '--sm-ai-panel-border',
  aiPanelBg: '--sm-ai-panel-bg',
  aiPanelShadow: '--sm-ai-panel-shadow',
  aiPanelHeaderBorder: '--sm-ai-panel-header-border',
  aiPanelTitle: '--sm-ai-panel-title',
  aiPanelBtnBorder: '--sm-ai-panel-btn-border',
  aiPanelBtnText: '--sm-ai-panel-btn-text',
  aiPanelBtnHoverBg: '--sm-ai-panel-btn-hover-bg',
  aiPanelBodyBg: '--sm-ai-panel-body-bg',
  aiPanelMediaBg: '--sm-ai-panel-media-bg',
  aiActionBtnBorder: '--sm-ai-action-btn-border',
  aiActionBtnBg: '--sm-ai-action-btn-bg',
  aiActionBtnText: '--sm-ai-action-btn-text',
  aiActionBtnHoverBg: '--sm-ai-action-btn-hover-bg',
  aiActionBtnHoverBorder: '--sm-ai-action-btn-hover-border',
  aiActionBtnHoverText: '--sm-ai-action-btn-hover-text',
  aiSenderSurfaceBg: '--sm-ai-sender-surface-bg',
  aiSenderSurfaceBorder: '--sm-ai-sender-surface-border',
  aiSenderSurfaceShadow: '--sm-ai-sender-surface-shadow',
  aiSenderIconBg: '--sm-ai-sender-icon-bg',
  aiSenderJumpShadow: '--sm-ai-sender-jump-shadow',
  aiSenderJumpHoverShadow: '--sm-ai-sender-jump-hover-shadow',
  aiSenderInputDisabled: '--sm-ai-sender-input-disabled',
  aiSenderSendText: '--sm-ai-sender-send-text',
  aiSenderLoadingBorderBase: '--sm-ai-sender-loading-border-base',
  aiSenderLoadingBorderActive: '--sm-ai-sender-loading-border-active',
  aiSenderLoadingPulseGlow: '--sm-ai-sender-loading-pulse-glow',
  aiSenderLoadingRingShadow: '--sm-ai-sender-loading-ring-shadow',
  aiSenderLoadingTrail: '--sm-ai-sender-loading-trail',
  aiSenderLoadingDuration: '--sm-ai-sender-loading-duration',
  aiSenderLoadingDirection: '--sm-ai-sender-loading-direction',
  aiWelcomeText: '--sm-ai-welcome-text',
  aiWelcomeDesc: '--sm-ai-welcome-desc',
  aiWelcomePromptText: '--sm-ai-welcome-prompt-text',
  aiWelcomeHeroBg: '--sm-ai-welcome-hero-bg',
  aiWelcomeHeroBorder: '--sm-ai-welcome-hero-border',
  aiWelcomeHeroShadow: '--sm-ai-welcome-hero-shadow',
  aiWelcomeHeroOverlay: '--sm-ai-welcome-hero-overlay',
  aiWelcomeTitleGradient: '--sm-ai-welcome-title-gradient',
  aiWelcomeTitleShadow: '--sm-ai-welcome-title-shadow',
  aiWelcomePromptBorder: '--sm-ai-welcome-prompt-border',
  aiWelcomePromptBg: '--sm-ai-welcome-prompt-bg',
  aiWelcomePromptShadow: '--sm-ai-welcome-prompt-shadow',
  aiWelcomePromptHoverBorder: '--sm-ai-welcome-prompt-hover-border',
  aiWelcomePromptHoverShadow: '--sm-ai-welcome-prompt-hover-shadow',
  aiWelcomeLogoShadow: '--sm-ai-welcome-logo-shadow',
  aiMessagesScrollbarThumb: '--sm-ai-messages-scrollbar-thumb',
  aiMessagesScrollbarThumbBorder: '--sm-ai-messages-scrollbar-thumb-border',
  aiMessagesScrollbarThumbInset: '--sm-ai-messages-scrollbar-thumb-inset',
  aiMessagesScrollbarThumbHover: '--sm-ai-messages-scrollbar-thumb-hover',
  aiMessagesScrollbarThumbHoverShadow: '--sm-ai-messages-scrollbar-thumb-hover-shadow',
  aiMessagesCodeBg: '--sm-ai-messages-code-bg',
  aiMessagesInlineCodeBg: '--sm-ai-messages-inline-code-bg',
  aiPanelHeaderBg: '--sm-ai-panel-header-bg',
  aiPanelPlaceholderBg: '--sm-ai-panel-placeholder-bg',
};

export const setThemeName = (theme: ThemeName): void => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEY, theme);
};

export const applyLitTheme = (config: LitThemeConfig): void => {
  const root = document.documentElement;
  delete root.dataset.theme;

  const entries = Object.entries(config) as [keyof LitThemeConfig, string | undefined][];
  for (const [key, value] of entries) {
    if (!value) {
      continue;
    }
    root.style.setProperty(KEY_TO_VAR[key], value);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
};

export const initLitTheme = (): void => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return;
  }

  try {
    const parsed = JSON.parse(saved) as LitThemeConfig;
    if (parsed && typeof parsed === 'object') {
      applyLitTheme(parsed);
      return;
    }
  } catch {
    if (saved === 'light' || saved === 'dark') {
      setThemeName(saved);
    }
  }
};
