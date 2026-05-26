/**
 * 主题管理器 - Ant Design 风格
 * 提供简化的主题定制 API
 */

export type ThemeName = 'light' | 'dark' | 'green';

/**
 * Ant Design 风格的主题配置
 */
export interface ThemeConfig {
  /** 主色 */
  colorPrimary?: string;
  /** 成功色 */
  colorSuccess?: string;
  /** 警告色 */
  colorWarning?: string;
  /** 错误色 */
  colorError?: string;
  /** 信息色 */
  colorInfo?: string;
  /** 主文本色 */
  colorText?: string;
  /** 次要文本色 */
  colorTextSecondary?: string;
  /** 禁用色 */
  colorTextDisabled?: string;
  /** 背景色 */
  colorBg?: string;
  /** 容器背景色 */
  colorBgContainer?: string;
  /** 页面背景色 */
  colorBgLayout?: string;
  /** 边框色 */
  colorBorder?: string;
  /** 边框次要色 */
  colorBorderSecondary?: string;
  /** 圆角 */
  borderRadius?: string | number;
  /** 字体大小 */
  fontSize?: string | number;
  /** 字体系列 */
  fontFamily?: string;
}

const THEME_STORAGE_KEY = 'sm-layout-theme';

// 默认主题
const DEFAULT_THEME: ThemeName = 'light';

/**
 * 获取当前主题名称
 */
export function getCurrentTheme(): ThemeName | 'custom' {
  const theme = document.documentElement.getAttribute('data-theme') as ThemeName | 'custom' | null;
  return theme || DEFAULT_THEME;
}

/**
 * 设置预定义主题
 * @param theme 'light' | 'dark' | 'green'
 */
export function setTheme(theme: ThemeName): void {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  dispatchThemeEvent(theme);
}

/**
 * 应用自定义主题配置
 * @param config 主题配置对象，支持 Ant Design 风格变量
 * 
 * @example
 * // 简单示例 - 只需要设置主色
 * window.smTheme.applyTheme({ colorPrimary: '#00b96b' });
 * 
 * // 完整示例
 * window.smTheme.applyTheme({
 *   colorPrimary: '#00b96b',
 *   colorBg: '#1a1a2e',
 *   colorText: '#eaeaea',
 *   borderRadius: 4
 * });
 */
export function applyTheme(config: ThemeConfig): void {
  const root = document.documentElement;
  
  // 清除预定义主题
  root.removeAttribute('data-theme');
  
  // 应用配置
  const entries = Object.entries(config) as [keyof ThemeConfig, any][];
  
  for (const [key, value] of entries) {
    const varName = configKeyToCssVar(key);
    if (varName && value !== undefined) {
      // 处理数值类型的圆角
      if (key === 'borderRadius' && typeof value === 'number') {
        root.style.setProperty(varName, `${value}px`);
      } else {
        root.style.setProperty(varName, String(value));
      }
    }
  }
  
  localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(config));
  dispatchThemeEvent('custom');
}

/**
 * 切换主题（深色 <-> 浅色）
 */
export function toggleTheme(): void {
  const current = getCurrentTheme();
  if (current === 'dark' || current === 'custom') {
    setTheme('light');
  } else {
    setTheme('dark');
  }
}

/**
 * 初始化主题（从 localStorage 恢复，默认浅色）
 */
export function initTheme(): void {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  
  if (saved) {
    try {
      // 尝试解析为自定义配置
      const config = JSON.parse(saved);
      if (typeof config === 'object' && config !== null) {
        applyTheme(config);
        return;
      }
    } catch {
      // 如果不是 JSON，则作为预定义主题名处理
    }
    
    // 作为预定义主题
    if (saved === 'light' || saved === 'dark' || saved === 'green') {
      setTheme(saved);
      return;
    }
  }
  
  // 默认浅色主题
  setTheme(DEFAULT_THEME);
}

// 自动初始化
initTheme();

/**
 * 获取已保存的主题配置
 */
export function getSavedConfig(): ThemeConfig | ThemeName | null {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (!saved) return null;
  
  try {
    return JSON.parse(saved);
  } catch {
    return saved as ThemeName;
  }
}

// 内部函数：将配置键转换为 CSS 变量名
function configKeyToCssVar(key: keyof ThemeConfig): string | null {
  const mapping: Record<keyof ThemeConfig, string> = {
    colorPrimary: '--sm-color-primary',
    colorSuccess: '--sm-color-success',
    colorWarning: '--sm-color-warning',
    colorError: '--sm-color-error',
    colorInfo: '--sm-color-info',
    colorText: '--sm-color-text',
    colorTextSecondary: '--sm-color-text-secondary',
    colorTextDisabled: '--sm-color-text-disabled',
    colorBg: '--sm-color-bg',
    colorBgContainer: '--sm-color-bg-container',
    colorBgLayout: '--sm-color-bg-layout',
    colorBorder: '--sm-color-border',
    colorBorderSecondary: '--sm-color-border-secondary',
    borderRadius: '--sm-border-radius',
    fontSize: '--sm-font-size',
    fontFamily: '--sm-font-family',
  };
  return mapping[key] || null;
}

// 派发主题变更事件
function dispatchThemeEvent(theme: ThemeName | 'custom'): void {
  window.dispatchEvent(new CustomEvent('sm-theme-change', { detail: { theme } }));
}

// 导出供外部使用
(window as any).smTheme = {
  /** 获取当前主题名称 */
  getCurrentTheme,
  /** 设置预定义主题 */
  setTheme,
  /** 应用自定义主题配置 */
  applyTheme,
  /** 切换主题 */
  toggleTheme,
  /** 初始化主题 */
  initTheme,
  /** 获取保存的配置 */
  getSavedConfig,
  /** 预定义主题常量 */
  themes: ['dark', 'light', 'green'] as const
};
