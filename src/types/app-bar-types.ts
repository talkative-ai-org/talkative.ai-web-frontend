/**
 * App Bar Types
 *
 * Type definitions for the application bar and breadcrumb navigation system.
 * Supports dynamic breadcrumb generation and customization.
 */

/**
 * Represents a single breadcrumb item in the navigation trail
 */
export interface BreadcrumbItem {
  /**
   * Display label for the breadcrumb
   */
  label: string;

  /**
   * Navigation path (optional for the current page)
   */
  href?: string;

  /**
   * Optional icon component from lucide-react
   */
  icon?: React.ComponentType<{ className?: string }>;
}

/**
 * Configuration options for the app bar
 */
export interface AppBarConfig {
  /**
   * Whether to show the breadcrumb navigation
   * @default true
   */
  showBreadcrumbs?: boolean;

  /**
   * Custom title to override automatic breadcrumb generation
   */
  title?: string;

  /**
   * Custom subtitle for additional context
   */
  subtitle?: string;

  /**
   * Custom breadcrumb items to override automatic generation
   */
  customBreadcrumbs?: BreadcrumbItem[];
}

/**
 * Context value provided by AppBarProvider
 */
export interface AppBarContextValue {
  /**
   * Current breadcrumb items
   */
  breadcrumbs: BreadcrumbItem[];

  /**
   * Update breadcrumbs programmatically
   */
  setBreadcrumbs: (breadcrumbs: BreadcrumbItem[]) => void;

  /**
   * Update app bar configuration
   */
  setConfig: (config: AppBarConfig) => void;

  /**
   * Current app bar configuration
   */
  config: AppBarConfig;

  /**
   * Current page title derived from breadcrumbs or config
   */
  pageTitle: string;

  /**
   * Whether the app bar is currently visible (expanded)
   */
  isVisible: boolean;

  /**
   * Toggle app bar visibility
   */
  setIsVisible: (visible: boolean) => void;
}

/**
 * Props for the AppBarProvider component
 */
export interface AppBarProviderProps {
  children: React.ReactNode;
}
