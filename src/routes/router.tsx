import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '../components/templates/AppLayout/AppLayout.tsx'
import { Home } from '../pages/Home/Home.tsx'
import { ColorPage } from '../pages/Primitives/Color/ColorPage.tsx'
import { SizePage } from '../pages/Primitives/Size/SizePage.tsx'
import { TypographyPage } from '../pages/Primitives/Typography/TypographyPage.tsx'
import { TokenNamesPage } from '../pages/Primitives/TokenNames/TokenNamesPage.tsx'
import { ColorUsagePage } from '../pages/Foundations/ColorUsage/ColorUsagePage.tsx'
import { TypographyUsagePage } from '../pages/Foundations/Typography/TypographyUsagePage.tsx'
import { LayoutPage } from '../pages/Foundations/Layout/LayoutPage.tsx'
import { IconsPage } from '../pages/Foundations/Icons/IconsPage.tsx'
import { InstallationPage } from '../pages/React/Installation/InstallationPage.tsx'
import { ThemingPage } from '../pages/React/Theming/ThemingPage.tsx'
import { DataVisualizationPage } from '../pages/UIPatterns/DataVisualization/DataVisualizationPage.tsx'
import { NavigationPage } from '../pages/UIPatterns/Navigation/NavigationPage.tsx'
import { NotificationMessagingPage } from '../pages/UIPatterns/NotificationMessaging/NotificationMessagingPage.tsx'
import { UIPatternsPage } from '../pages/UIPatterns/Overview/UIPatternsPage.tsx'
import { FormsPage } from '../pages/UIPatterns/Forms/FormsPage.tsx'
import { SavingPage } from '../pages/UIPatterns/Saving/SavingPage.tsx'
import { LoadingPage } from '../pages/UIPatterns/Loading/LoadingPage.tsx'
import { EmptyStatesPage } from '../pages/UIPatterns/EmptyStates/EmptyStatesPage.tsx'
import { TablesAndListsPage } from '../pages/UIPatterns/TablesAndLists/TablesAndListsPage.tsx'
import { ResponsiveLayoutPage } from '../pages/UIPatterns/ResponsiveLayout/ResponsiveLayoutPage.tsx'
import { DatesNumbersCurrencyPage } from '../pages/UIPatterns/DatesNumbersCurrency/DatesNumbersCurrencyPage.tsx'
import { ErrorsAndDegradedStatesPage } from '../pages/UIPatterns/ErrorsAndDegradedStates/ErrorsAndDegradedStatesPage.tsx'
import { ProgressiveDisclosurePage } from '../pages/UIPatterns/ProgressiveDisclosure/ProgressiveDisclosurePage.tsx'
import { ComponentStatusPage } from '../pages/ComponentStatus/ComponentStatusPage.tsx'
import { ScenarioPatternsPage } from '../pages/ScenarioPatterns/Overview/ScenarioPatternsPage.tsx'
import { CopyPage } from '../pages/ScenarioPatterns/Copy/CopyPage.tsx'
import { CreatePage } from '../pages/ScenarioPatterns/Create/CreatePage.tsx'
import { CustomizePage } from '../pages/ScenarioPatterns/Customize/CustomizePage.tsx'
import { DelegatePage } from '../pages/ScenarioPatterns/Delegate/DelegatePage.tsx'
import { DeletePage } from '../pages/ScenarioPatterns/Delete/DeletePage.tsx'
import { EditPage } from '../pages/ScenarioPatterns/Edit/EditPage.tsx'
import { FilterPage } from '../pages/ScenarioPatterns/Filter/FilterPage.tsx'
import { SearchPage } from '../pages/ScenarioPatterns/Search/SearchPage.tsx'
import { ViewPage } from '../pages/ScenarioPatterns/View/ViewPage.tsx'
import { HooksPage } from '../pages/Hooks/Overview/HooksPage.tsx'
import { UseClickOutsidePage } from '../pages/Hooks/UseClickOutside/UseClickOutsidePage.tsx'
import { UseConfirmPage } from '../pages/Hooks/UseConfirm/UseConfirmPage.tsx'
import { UseDisclosurePage } from '../pages/Hooks/UseDisclosure/UseDisclosurePage.tsx'
import { UseCopyToClipboardPage } from '../pages/Hooks/UseCopyToClipboard/UseCopyToClipboardPage.tsx'
import { UseDebouncedValuePage } from '../pages/Hooks/UseDebouncedValue/UseDebouncedValuePage.tsx'
import { UseKeyboardShortcutPage } from '../pages/Hooks/UseKeyboardShortcut/UseKeyboardShortcutPage.tsx'
import { UseLocalStoragePage } from '../pages/Hooks/UseLocalStorage/UseLocalStoragePage.tsx'
import { UseFocusZonePage } from '../pages/Hooks/UseFocusZone/UseFocusZonePage.tsx'
import { UseInViewPage } from '../pages/Hooks/UseInView/UseInViewPage.tsx'
import { UseIntervalPage } from '../pages/Hooks/UseInterval/UseIntervalPage.tsx'
import { UseOnlineStatusPage } from '../pages/Hooks/UseOnlineStatus/UseOnlineStatusPage.tsx'
import { UsePaginationPage } from '../pages/Hooks/UsePagination/UsePaginationPage.tsx'
import { UsePreviousPage } from '../pages/Hooks/UsePrevious/UsePreviousPage.tsx'
import { UseReducedMotionPage } from '../pages/Hooks/UseReducedMotion/UseReducedMotionPage.tsx'
import { UseSelectionPage } from '../pages/Hooks/UseSelection/UseSelectionPage.tsx'
import { UseFocusTrapPage } from '../pages/Hooks/UseFocusTrap/UseFocusTrapPage.tsx'
import { UseMediaQueryPage } from '../pages/Hooks/UseMediaQuery/UseMediaQueryPage.tsx'
import { UseOnEscapePressPage } from '../pages/Hooks/UseOnEscapePress/UseOnEscapePressPage.tsx'
import { UseResizeObserverPage } from '../pages/Hooks/UseResizeObserver/UseResizeObserverPage.tsx'
import { UseSafeTimeoutPage } from '../pages/Hooks/UseSafeTimeout/UseSafeTimeoutPage.tsx'
import { UseThemePage } from '../pages/Hooks/UseTheme/UseThemePage.tsx'
import { UseToastPage } from '../pages/Hooks/UseToast/UseToastPage.tsx'
import { ComponentsPage } from '../pages/Components/Overview/ComponentsPage.tsx'
import { ActionListOverviewPage } from '../pages/Components/ActionList/ActionListOverviewPage.tsx'
import { ActionListGuidelinesPage } from '../pages/Components/ActionList/ActionListGuidelinesPage.tsx'
import { ActionListAccessibilityPage } from '../pages/Components/ActionList/ActionListAccessibilityPage.tsx'
import { PasswordInputOverviewPage } from '../pages/Components/PasswordInput/PasswordInputOverviewPage.tsx'
import { PasswordInputGuidelinesPage } from '../pages/Components/PasswordInput/PasswordInputGuidelinesPage.tsx'
import { PasswordInputAccessibilityPage } from '../pages/Components/PasswordInput/PasswordInputAccessibilityPage.tsx'
import { PasswordRulesOverviewPage } from '../pages/Components/PasswordRules/PasswordRulesOverviewPage.tsx'
import { PasswordRulesGuidelinesPage } from '../pages/Components/PasswordRules/PasswordRulesGuidelinesPage.tsx'
import { PasswordRulesAccessibilityPage } from '../pages/Components/PasswordRules/PasswordRulesAccessibilityPage.tsx'
import { SearchFieldOverviewPage } from '../pages/Components/SearchField/SearchFieldOverviewPage.tsx'
import { SearchFieldGuidelinesPage } from '../pages/Components/SearchField/SearchFieldGuidelinesPage.tsx'
import { SearchFieldAccessibilityPage } from '../pages/Components/SearchField/SearchFieldAccessibilityPage.tsx'
import { CopyButtonOverviewPage } from '../pages/Components/CopyButton/CopyButtonOverviewPage.tsx'
import { CopyButtonGuidelinesPage } from '../pages/Components/CopyButton/CopyButtonGuidelinesPage.tsx'
import { CopyButtonAccessibilityPage } from '../pages/Components/CopyButton/CopyButtonAccessibilityPage.tsx'
import { CodeOverviewPage } from '../pages/Components/Code/CodeOverviewPage.tsx'
import { CodeGuidelinesPage } from '../pages/Components/Code/CodeGuidelinesPage.tsx'
import { CodeAccessibilityPage } from '../pages/Components/Code/CodeAccessibilityPage.tsx'
import { CodeBlockOverviewPage } from '../pages/Components/CodeBlock/CodeBlockOverviewPage.tsx'
import { CodeBlockGuidelinesPage } from '../pages/Components/CodeBlock/CodeBlockGuidelinesPage.tsx'
import { CodeBlockAccessibilityPage } from '../pages/Components/CodeBlock/CodeBlockAccessibilityPage.tsx'
import { ActionBarOverviewPage } from '../pages/Components/ActionBar/ActionBarOverviewPage.tsx'
import { ActionBarGuidelinesPage } from '../pages/Components/ActionBar/ActionBarGuidelinesPage.tsx'
import { ActionBarAccessibilityPage } from '../pages/Components/ActionBar/ActionBarAccessibilityPage.tsx'
import { ActionMenuOverviewPage } from '../pages/Components/ActionMenu/ActionMenuOverviewPage.tsx'
import { ActionMenuGuidelinesPage } from '../pages/Components/ActionMenu/ActionMenuGuidelinesPage.tsx'
import { ActionMenuAccessibilityPage } from '../pages/Components/ActionMenu/ActionMenuAccessibilityPage.tsx'
import { ButtonOverviewPage } from '../pages/Components/Button/ButtonOverviewPage.tsx'
import { ButtonGuidelinesPage } from '../pages/Components/Button/ButtonGuidelinesPage.tsx'
import { ButtonAccessibilityPage } from '../pages/Components/Button/ButtonAccessibilityPage.tsx'
import { Shots } from '../dev/Shots.tsx'
import { IconButtonOverviewPage } from '../pages/Components/IconButton/IconButtonOverviewPage.tsx'
import { IconButtonGuidelinesPage } from '../pages/Components/IconButton/IconButtonGuidelinesPage.tsx'
import { IconButtonAccessibilityPage } from '../pages/Components/IconButton/IconButtonAccessibilityPage.tsx'
import { SegmentedControlOverviewPage } from '../pages/Components/SegmentedControl/SegmentedControlOverviewPage.tsx'
import { SegmentedControlGuidelinesPage } from '../pages/Components/SegmentedControl/SegmentedControlGuidelinesPage.tsx'
import { SegmentedControlAccessibilityPage } from '../pages/Components/SegmentedControl/SegmentedControlAccessibilityPage.tsx'
import { AutocompleteOverviewPage } from '../pages/Components/Autocomplete/AutocompleteOverviewPage.tsx'
import { AutocompleteGuidelinesPage } from '../pages/Components/Autocomplete/AutocompleteGuidelinesPage.tsx'
import { AutocompleteAccessibilityPage } from '../pages/Components/Autocomplete/AutocompleteAccessibilityPage.tsx'
import { CheckboxOverviewPage } from '../pages/Components/Checkbox/CheckboxOverviewPage.tsx'
import { CheckboxGuidelinesPage } from '../pages/Components/Checkbox/CheckboxGuidelinesPage.tsx'
import { CheckboxAccessibilityPage } from '../pages/Components/Checkbox/CheckboxAccessibilityPage.tsx'
import { FormControlOverviewPage } from '../pages/Components/FormControl/FormControlOverviewPage.tsx'
import { FormControlGuidelinesPage } from '../pages/Components/FormControl/FormControlGuidelinesPage.tsx'
import { FormControlAccessibilityPage } from '../pages/Components/FormControl/FormControlAccessibilityPage.tsx'
import { RadioOverviewPage } from '../pages/Components/Radio/RadioOverviewPage.tsx'
import { RadioGuidelinesPage } from '../pages/Components/Radio/RadioGuidelinesPage.tsx'
import { RadioAccessibilityPage } from '../pages/Components/Radio/RadioAccessibilityPage.tsx'
import { SelectOverviewPage } from '../pages/Components/Select/SelectOverviewPage.tsx'
import { SelectGuidelinesPage } from '../pages/Components/Select/SelectGuidelinesPage.tsx'
import { SelectAccessibilityPage } from '../pages/Components/Select/SelectAccessibilityPage.tsx'
import { TextInputOverviewPage } from '../pages/Components/TextInput/TextInputOverviewPage.tsx'
import { TextInputGuidelinesPage } from '../pages/Components/TextInput/TextInputGuidelinesPage.tsx'
import { TextInputAccessibilityPage } from '../pages/Components/TextInput/TextInputAccessibilityPage.tsx'
import { NavListOverviewPage } from '../pages/Components/NavList/NavListOverviewPage.tsx'
import { NavListGuidelinesPage } from '../pages/Components/NavList/NavListGuidelinesPage.tsx'
import { NavListAccessibilityPage } from '../pages/Components/NavList/NavListAccessibilityPage.tsx'
import { AvatarOverviewPage } from '../pages/Components/Avatar/AvatarOverviewPage.tsx'
import { AvatarGuidelinesPage } from '../pages/Components/Avatar/AvatarGuidelinesPage.tsx'
import { AvatarAccessibilityPage } from '../pages/Components/Avatar/AvatarAccessibilityPage.tsx'
import { AvatarStackOverviewPage } from '../pages/Components/AvatarStack/AvatarStackOverviewPage.tsx'
import { AvatarStackGuidelinesPage } from '../pages/Components/AvatarStack/AvatarStackGuidelinesPage.tsx'
import { AvatarStackAccessibilityPage } from '../pages/Components/AvatarStack/AvatarStackAccessibilityPage.tsx'
import { CounterLabelOverviewPage } from '../pages/Components/CounterLabel/CounterLabelOverviewPage.tsx'
import { CounterLabelGuidelinesPage } from '../pages/Components/CounterLabel/CounterLabelGuidelinesPage.tsx'
import { CounterLabelAccessibilityPage } from '../pages/Components/CounterLabel/CounterLabelAccessibilityPage.tsx'
import { NotificationBadgeOverviewPage } from '../pages/Components/NotificationBadge/NotificationBadgeOverviewPage.tsx'
import { NotificationBadgeGuidelinesPage } from '../pages/Components/NotificationBadge/NotificationBadgeGuidelinesPage.tsx'
import { NotificationBadgeAccessibilityPage } from '../pages/Components/NotificationBadge/NotificationBadgeAccessibilityPage.tsx'
import { LabelOverviewPage } from '../pages/Components/Label/LabelOverviewPage.tsx'
import { LabelGuidelinesPage } from '../pages/Components/Label/LabelGuidelinesPage.tsx'
import { LabelAccessibilityPage } from '../pages/Components/Label/LabelAccessibilityPage.tsx'
import { LabelGroupOverviewPage } from '../pages/Components/LabelGroup/LabelGroupOverviewPage.tsx'
import { LabelGroupGuidelinesPage } from '../pages/Components/LabelGroup/LabelGroupGuidelinesPage.tsx'
import { LabelGroupAccessibilityPage } from '../pages/Components/LabelGroup/LabelGroupAccessibilityPage.tsx'
import { BlankslateOverviewPage } from '../pages/Components/Blankslate/BlankslateOverviewPage.tsx'
import { BlankslateGuidelinesPage } from '../pages/Components/Blankslate/BlankslateGuidelinesPage.tsx'
import { BlankslateAccessibilityPage } from '../pages/Components/Blankslate/BlankslateAccessibilityPage.tsx'
import { BreadcrumbsOverviewPage } from '../pages/Components/Breadcrumbs/BreadcrumbsOverviewPage.tsx'
import { BreadcrumbsGuidelinesPage } from '../pages/Components/Breadcrumbs/BreadcrumbsGuidelinesPage.tsx'
import { BreadcrumbsAccessibilityPage } from '../pages/Components/Breadcrumbs/BreadcrumbsAccessibilityPage.tsx'
import { PaginationOverviewPage } from '../pages/Components/Pagination/PaginationOverviewPage.tsx'
import { PaginationGuidelinesPage } from '../pages/Components/Pagination/PaginationGuidelinesPage.tsx'
import { PaginationAccessibilityPage } from '../pages/Components/Pagination/PaginationAccessibilityPage.tsx'
import { LinkOverviewPage } from '../pages/Components/Link/LinkOverviewPage.tsx'
import { LinkGuidelinesPage } from '../pages/Components/Link/LinkGuidelinesPage.tsx'
import { LinkAccessibilityPage } from '../pages/Components/Link/LinkAccessibilityPage.tsx'
import { AnchoredOverlayOverviewPage } from '../pages/Components/AnchoredOverlay/AnchoredOverlayOverviewPage.tsx'
import { AnchoredOverlayGuidelinesPage } from '../pages/Components/AnchoredOverlay/AnchoredOverlayGuidelinesPage.tsx'
import { AnchoredOverlayAccessibilityPage } from '../pages/Components/AnchoredOverlay/AnchoredOverlayAccessibilityPage.tsx'
import { ConfirmationDialogOverviewPage } from '../pages/Components/ConfirmationDialog/ConfirmationDialogOverviewPage.tsx'
import { ConfirmationDialogGuidelinesPage } from '../pages/Components/ConfirmationDialog/ConfirmationDialogGuidelinesPage.tsx'
import { ConfirmationDialogAccessibilityPage } from '../pages/Components/ConfirmationDialog/ConfirmationDialogAccessibilityPage.tsx'
import { DialogOverviewPage } from '../pages/Components/Dialog/DialogOverviewPage.tsx'
import { DialogGuidelinesPage } from '../pages/Components/Dialog/DialogGuidelinesPage.tsx'
import { DialogAccessibilityPage } from '../pages/Components/Dialog/DialogAccessibilityPage.tsx'
import { OverlayOverviewPage } from '../pages/Components/Overlay/OverlayOverviewPage.tsx'
import { OverlayGuidelinesPage } from '../pages/Components/Overlay/OverlayGuidelinesPage.tsx'
import { OverlayAccessibilityPage } from '../pages/Components/Overlay/OverlayAccessibilityPage.tsx'
import { PopoverOverviewPage } from '../pages/Components/Popover/PopoverOverviewPage.tsx'
import { PopoverGuidelinesPage } from '../pages/Components/Popover/PopoverGuidelinesPage.tsx'
import { PopoverAccessibilityPage } from '../pages/Components/Popover/PopoverAccessibilityPage.tsx'
import { BannerOverviewPage } from '../pages/Components/Banner/BannerOverviewPage.tsx'
import { BannerGuidelinesPage } from '../pages/Components/Banner/BannerGuidelinesPage.tsx'
import { BannerAccessibilityPage } from '../pages/Components/Banner/BannerAccessibilityPage.tsx'
import { InlineMessageOverviewPage } from '../pages/Components/InlineMessage/InlineMessageOverviewPage.tsx'
import { InlineMessageGuidelinesPage } from '../pages/Components/InlineMessage/InlineMessageGuidelinesPage.tsx'
import { InlineMessageAccessibilityPage } from '../pages/Components/InlineMessage/InlineMessageAccessibilityPage.tsx'
import { ProgressBarOverviewPage } from '../pages/Components/ProgressBar/ProgressBarOverviewPage.tsx'
import { ProgressBarGuidelinesPage } from '../pages/Components/ProgressBar/ProgressBarGuidelinesPage.tsx'
import { ProgressBarAccessibilityPage } from '../pages/Components/ProgressBar/ProgressBarAccessibilityPage.tsx'
import { SkeletonAvatarOverviewPage } from '../pages/Components/SkeletonAvatar/SkeletonAvatarOverviewPage.tsx'
import { SkeletonAvatarGuidelinesPage } from '../pages/Components/SkeletonAvatar/SkeletonAvatarGuidelinesPage.tsx'
import { SkeletonAvatarAccessibilityPage } from '../pages/Components/SkeletonAvatar/SkeletonAvatarAccessibilityPage.tsx'
import { SkeletonBoxOverviewPage } from '../pages/Components/SkeletonBox/SkeletonBoxOverviewPage.tsx'
import { SkeletonBoxGuidelinesPage } from '../pages/Components/SkeletonBox/SkeletonBoxGuidelinesPage.tsx'
import { SkeletonBoxAccessibilityPage } from '../pages/Components/SkeletonBox/SkeletonBoxAccessibilityPage.tsx'
import { SkeletonTextOverviewPage } from '../pages/Components/SkeletonText/SkeletonTextOverviewPage.tsx'
import { SkeletonTextGuidelinesPage } from '../pages/Components/SkeletonText/SkeletonTextGuidelinesPage.tsx'
import { SkeletonTextAccessibilityPage } from '../pages/Components/SkeletonText/SkeletonTextAccessibilityPage.tsx'
import { SpinnerOverviewPage } from '../pages/Components/Spinner/SpinnerOverviewPage.tsx'
import { SpinnerGuidelinesPage } from '../pages/Components/Spinner/SpinnerGuidelinesPage.tsx'
import { SpinnerAccessibilityPage } from '../pages/Components/Spinner/SpinnerAccessibilityPage.tsx'
import { TokenOverviewPage } from '../pages/Components/Token/TokenOverviewPage.tsx'
import { TokenGuidelinesPage } from '../pages/Components/Token/TokenGuidelinesPage.tsx'
import { TokenAccessibilityPage } from '../pages/Components/Token/TokenAccessibilityPage.tsx'
import { ToastOverviewPage } from '../pages/Components/Toast/ToastOverviewPage.tsx'
import { ToastGuidelinesPage } from '../pages/Components/Toast/ToastGuidelinesPage.tsx'
import { ToastAccessibilityPage } from '../pages/Components/Toast/ToastAccessibilityPage.tsx'
import { TableOverviewPage } from '../pages/Components/Table/TableOverviewPage.tsx'
import { TableGuidelinesPage } from '../pages/Components/Table/TableGuidelinesPage.tsx'
import { TableAccessibilityPage } from '../pages/Components/Table/TableAccessibilityPage.tsx'
import { StatCardOverviewPage } from '../pages/Components/StatCard/StatCardOverviewPage.tsx'
import { StatCardGuidelinesPage } from '../pages/Components/StatCard/StatCardGuidelinesPage.tsx'
import { StatCardAccessibilityPage } from '../pages/Components/StatCard/StatCardAccessibilityPage.tsx'
import { CardOverviewPage } from '../pages/Components/Card/CardOverviewPage.tsx'
import { CardGuidelinesPage } from '../pages/Components/Card/CardGuidelinesPage.tsx'
import { CardAccessibilityPage } from '../pages/Components/Card/CardAccessibilityPage.tsx'
import { StackOverviewPage } from '../pages/Components/Stack/StackOverviewPage.tsx'
import { StackGuidelinesPage } from '../pages/Components/Stack/StackGuidelinesPage.tsx'
import { StackAccessibilityPage } from '../pages/Components/Stack/StackAccessibilityPage.tsx'
import { ContainerOverviewPage } from '../pages/Components/Container/ContainerOverviewPage.tsx'
import { ContainerGuidelinesPage } from '../pages/Components/Container/ContainerGuidelinesPage.tsx'
import { ContainerAccessibilityPage } from '../pages/Components/Container/ContainerAccessibilityPage.tsx'
import { SplitPageLayoutOverviewPage } from '../pages/Components/SplitPageLayout/SplitPageLayoutOverviewPage.tsx'
import { SplitPageLayoutGuidelinesPage } from '../pages/Components/SplitPageLayout/SplitPageLayoutGuidelinesPage.tsx'
import { SplitPageLayoutAccessibilityPage } from '../pages/Components/SplitPageLayout/SplitPageLayoutAccessibilityPage.tsx'
import { PageHeaderOverviewPage } from '../pages/Components/PageHeader/PageHeaderOverviewPage.tsx'
import { PageHeaderGuidelinesPage } from '../pages/Components/PageHeader/PageHeaderGuidelinesPage.tsx'
import { PageHeaderAccessibilityPage } from '../pages/Components/PageHeader/PageHeaderAccessibilityPage.tsx'
import { AppShellOverviewPage } from '../pages/Components/AppShell/AppShellOverviewPage.tsx'
import { AppShellGuidelinesPage } from '../pages/Components/AppShell/AppShellGuidelinesPage.tsx'
import { AppShellAccessibilityPage } from '../pages/Components/AppShell/AppShellAccessibilityPage.tsx'
import { AppShellExample } from '../pages/Components/AppShell/AppShellExample.tsx'
import { DateRangePickerOverviewPage } from '../pages/Components/DateRangePicker/DateRangePickerOverviewPage.tsx'
import { DateRangePickerGuidelinesPage } from '../pages/Components/DateRangePicker/DateRangePickerGuidelinesPage.tsx'
import { DateRangePickerAccessibilityPage } from '../pages/Components/DateRangePicker/DateRangePickerAccessibilityPage.tsx'
import { TooltipOverviewPage } from '../pages/Components/Tooltip/TooltipOverviewPage.tsx'
import { TooltipGuidelinesPage } from '../pages/Components/Tooltip/TooltipGuidelinesPage.tsx'
import { TooltipAccessibilityPage } from '../pages/Components/Tooltip/TooltipAccessibilityPage.tsx'
import { UnderlineTabsOverviewPage } from '../pages/Components/UnderlineTabs/UnderlineTabsOverviewPage.tsx'
import { UnderlineTabsGuidelinesPage } from '../pages/Components/UnderlineTabs/UnderlineTabsGuidelinesPage.tsx'
import { UnderlineTabsAccessibilityPage } from '../pages/Components/UnderlineTabs/UnderlineTabsAccessibilityPage.tsx'
import { CheckboxGroupOverviewPage } from '../pages/Components/CheckboxGroup/CheckboxGroupOverviewPage.tsx'
import { CheckboxGroupGuidelinesPage } from '../pages/Components/CheckboxGroup/CheckboxGroupGuidelinesPage.tsx'
import { CheckboxGroupAccessibilityPage } from '../pages/Components/CheckboxGroup/CheckboxGroupAccessibilityPage.tsx'
import { RadioGroupOverviewPage } from '../pages/Components/RadioGroup/RadioGroupOverviewPage.tsx'
import { RadioGroupGuidelinesPage } from '../pages/Components/RadioGroup/RadioGroupGuidelinesPage.tsx'
import { RadioGroupAccessibilityPage } from '../pages/Components/RadioGroup/RadioGroupAccessibilityPage.tsx'
import { TextareaOverviewPage } from '../pages/Components/Textarea/TextareaOverviewPage.tsx'
import { TextareaGuidelinesPage } from '../pages/Components/Textarea/TextareaGuidelinesPage.tsx'
import { TextareaAccessibilityPage } from '../pages/Components/Textarea/TextareaAccessibilityPage.tsx'
import { TextInputWithTokensOverviewPage } from '../pages/Components/TextInputWithTokens/TextInputWithTokensOverviewPage.tsx'
import { TextInputWithTokensGuidelinesPage } from '../pages/Components/TextInputWithTokens/TextInputWithTokensGuidelinesPage.tsx'
import { TextInputWithTokensAccessibilityPage } from '../pages/Components/TextInputWithTokens/TextInputWithTokensAccessibilityPage.tsx'
import { ToggleSwitchOverviewPage } from '../pages/Components/ToggleSwitch/ToggleSwitchOverviewPage.tsx'
import { ToggleSwitchGuidelinesPage } from '../pages/Components/ToggleSwitch/ToggleSwitchGuidelinesPage.tsx'
import { ToggleSwitchAccessibilityPage } from '../pages/Components/ToggleSwitch/ToggleSwitchAccessibilityPage.tsx'
import { Placeholder } from '../pages/Placeholder/Placeholder.tsx'

export const router = createBrowserRouter([
  // Só no desenvolvimento: a página usada para tirar as fotos dos componentes.
  ...(import.meta.env.DEV ? [{ path: '/__shots/:slug', element: <Shots /> }] : []),
  // Um app de exemplo, fora da moldura da documentação: os exemplos do AppShell o mostram numa janela própria.
  { path: '/examples/appshell/*', element: <AppShellExample /> },
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/component-status', element: <ComponentStatusPage /> },
      { path: '/foundations/colors', element: <ColorUsagePage /> },
      { path: '/foundations/typography', element: <TypographyUsagePage /> },
      { path: '/foundations/layout', element: <LayoutPage /> },
      { path: '/foundations/icons', element: <IconsPage /> },
      { path: '/react/installation', element: <InstallationPage /> },
      { path: '/react/theming', element: <ThemingPage /> },
      { path: '/patterns', element: <UIPatternsPage /> },
      { path: '/patterns/data-visualization', element: <DataVisualizationPage /> },
      { path: '/patterns/navigation', element: <NavigationPage /> },
      { path: '/patterns/notification-messaging', element: <NotificationMessagingPage /> },
      { path: '/patterns/loading', element: <LoadingPage /> },
      { path: '/patterns/empty-states', element: <EmptyStatesPage /> },
      { path: '/patterns/tables-and-lists', element: <TablesAndListsPage /> },
      { path: '/patterns/responsive-layout', element: <ResponsiveLayoutPage /> },
      { path: '/patterns/dates-numbers-currency', element: <DatesNumbersCurrencyPage /> },
      { path: '/patterns/errors-and-degraded-states', element: <ErrorsAndDegradedStatesPage /> },
      { path: '/patterns/progressive-disclosure', element: <ProgressiveDisclosurePage /> },
      { path: '/patterns/saving', element: <SavingPage /> },
      { path: '/patterns/forms', element: <FormsPage /> },
      { path: '/primitives/color', element: <ColorPage /> },
      { path: '/primitives/size', element: <SizePage /> },
      { path: '/primitives/typography', element: <TypographyPage /> },
      { path: '/primitives/token-names', element: <TokenNamesPage /> },
      { path: '/hooks', element: <HooksPage /> },
      { path: '/hooks/useClickOutside', element: <UseClickOutsidePage /> },
      { path: '/hooks/useConfirm', element: <UseConfirmPage /> },
      { path: '/hooks/useCopyToClipboard', element: <UseCopyToClipboardPage /> },
      { path: '/hooks/useDebouncedValue', element: <UseDebouncedValuePage /> },
      { path: '/hooks/useDisclosure', element: <UseDisclosurePage /> },
      { path: '/hooks/useKeyboardShortcut', element: <UseKeyboardShortcutPage /> },
      { path: '/hooks/useLocalStorage', element: <UseLocalStoragePage /> },
      { path: '/hooks/useFocusZone', element: <UseFocusZonePage /> },
      { path: '/hooks/useInView', element: <UseInViewPage /> },
      { path: '/hooks/useInterval', element: <UseIntervalPage /> },
      { path: '/hooks/useOnlineStatus', element: <UseOnlineStatusPage /> },
      { path: '/hooks/usePagination', element: <UsePaginationPage /> },
      { path: '/hooks/usePrevious', element: <UsePreviousPage /> },
      { path: '/hooks/useReducedMotion', element: <UseReducedMotionPage /> },
      { path: '/hooks/useSelection', element: <UseSelectionPage /> },
      { path: '/hooks/useFocusTrap', element: <UseFocusTrapPage /> },
      { path: '/hooks/useMediaQuery', element: <UseMediaQueryPage /> },
      { path: '/hooks/useOnEscapePress', element: <UseOnEscapePressPage /> },
      { path: '/hooks/useResizeObserver', element: <UseResizeObserverPage /> },
      { path: '/hooks/useSafeTimeout', element: <UseSafeTimeoutPage /> },
      { path: '/hooks/useTheme', element: <UseThemePage /> },
      { path: '/hooks/useToast', element: <UseToastPage /> },
      { path: '/scenario-patterns', element: <ScenarioPatternsPage /> },
      { path: '/scenario-patterns/copy', element: <CopyPage /> },
      { path: '/scenario-patterns/create', element: <CreatePage /> },
      { path: '/scenario-patterns/customize', element: <CustomizePage /> },
      { path: '/scenario-patterns/delegate', element: <DelegatePage /> },
      { path: '/scenario-patterns/delete', element: <DeletePage /> },
      { path: '/scenario-patterns/edit', element: <EditPage /> },
      { path: '/scenario-patterns/filter', element: <FilterPage /> },
      { path: '/scenario-patterns/search', element: <SearchPage /> },
      { path: '/scenario-patterns/view', element: <ViewPage /> },
      { path: '/components', element: <ComponentsPage /> },
      { path: '/components/actionlist', element: <ActionListOverviewPage /> },
      { path: '/components/actionlist/guidelines', element: <ActionListGuidelinesPage /> },
      { path: '/components/actionlist/accessibility', element: <ActionListAccessibilityPage /> },
      { path: '/components/passwordinput', element: <PasswordInputOverviewPage /> },
      { path: '/components/passwordinput/guidelines', element: <PasswordInputGuidelinesPage /> },
      { path: '/components/passwordinput/accessibility', element: <PasswordInputAccessibilityPage /> },
      { path: '/components/passwordrules', element: <PasswordRulesOverviewPage /> },
      { path: '/components/passwordrules/guidelines', element: <PasswordRulesGuidelinesPage /> },
      { path: '/components/passwordrules/accessibility', element: <PasswordRulesAccessibilityPage /> },
      { path: '/components/searchfield', element: <SearchFieldOverviewPage /> },
      { path: '/components/searchfield/guidelines', element: <SearchFieldGuidelinesPage /> },
      { path: '/components/searchfield/accessibility', element: <SearchFieldAccessibilityPage /> },
      { path: '/components/copybutton', element: <CopyButtonOverviewPage /> },
      { path: '/components/copybutton/guidelines', element: <CopyButtonGuidelinesPage /> },
      { path: '/components/copybutton/accessibility', element: <CopyButtonAccessibilityPage /> },
      { path: '/components/code', element: <CodeOverviewPage /> },
      { path: '/components/code/guidelines', element: <CodeGuidelinesPage /> },
      { path: '/components/code/accessibility', element: <CodeAccessibilityPage /> },
      { path: '/components/codeblock', element: <CodeBlockOverviewPage /> },
      { path: '/components/codeblock/guidelines', element: <CodeBlockGuidelinesPage /> },
      { path: '/components/codeblock/accessibility', element: <CodeBlockAccessibilityPage /> },
      { path: '/components/actionbar', element: <ActionBarOverviewPage /> },
      { path: '/components/actionbar/guidelines', element: <ActionBarGuidelinesPage /> },
      { path: '/components/actionbar/accessibility', element: <ActionBarAccessibilityPage /> },
      { path: '/components/actionmenu', element: <ActionMenuOverviewPage /> },
      { path: '/components/actionmenu/guidelines', element: <ActionMenuGuidelinesPage /> },
      { path: '/components/actionmenu/accessibility', element: <ActionMenuAccessibilityPage /> },
      { path: '/components/button', element: <ButtonOverviewPage /> },
      { path: '/components/button/guidelines', element: <ButtonGuidelinesPage /> },
      { path: '/components/button/accessibility', element: <ButtonAccessibilityPage /> },
      { path: '/components/iconbutton', element: <IconButtonOverviewPage /> },
      { path: '/components/iconbutton/guidelines', element: <IconButtonGuidelinesPage /> },
      { path: '/components/iconbutton/accessibility', element: <IconButtonAccessibilityPage /> },
      { path: '/components/segmentedcontrol', element: <SegmentedControlOverviewPage /> },
      { path: '/components/segmentedcontrol/guidelines', element: <SegmentedControlGuidelinesPage /> },
      { path: '/components/segmentedcontrol/accessibility', element: <SegmentedControlAccessibilityPage /> },
      { path: '/components/autocomplete', element: <AutocompleteOverviewPage /> },
      { path: '/components/autocomplete/guidelines', element: <AutocompleteGuidelinesPage /> },
      { path: '/components/autocomplete/accessibility', element: <AutocompleteAccessibilityPage /> },
      { path: '/components/checkbox', element: <CheckboxOverviewPage /> },
      { path: '/components/checkbox/guidelines', element: <CheckboxGuidelinesPage /> },
      { path: '/components/checkbox/accessibility', element: <CheckboxAccessibilityPage /> },
      { path: '/components/formcontrol', element: <FormControlOverviewPage /> },
      { path: '/components/formcontrol/guidelines', element: <FormControlGuidelinesPage /> },
      { path: '/components/formcontrol/accessibility', element: <FormControlAccessibilityPage /> },
      { path: '/components/radio', element: <RadioOverviewPage /> },
      { path: '/components/radio/guidelines', element: <RadioGuidelinesPage /> },
      { path: '/components/radio/accessibility', element: <RadioAccessibilityPage /> },
      { path: '/components/select', element: <SelectOverviewPage /> },
      { path: '/components/select/guidelines', element: <SelectGuidelinesPage /> },
      { path: '/components/select/accessibility', element: <SelectAccessibilityPage /> },
      { path: '/components/textinput', element: <TextInputOverviewPage /> },
      { path: '/components/textinput/guidelines', element: <TextInputGuidelinesPage /> },
      { path: '/components/textinput/accessibility', element: <TextInputAccessibilityPage /> },
      { path: '/components/navlist', element: <NavListOverviewPage /> },
      { path: '/components/navlist/guidelines', element: <NavListGuidelinesPage /> },
      { path: '/components/navlist/accessibility', element: <NavListAccessibilityPage /> },
      { path: '/components/avatar', element: <AvatarOverviewPage /> },
      { path: '/components/avatar/guidelines', element: <AvatarGuidelinesPage /> },
      { path: '/components/avatar/accessibility', element: <AvatarAccessibilityPage /> },
      { path: '/components/avatarstack', element: <AvatarStackOverviewPage /> },
      { path: '/components/avatarstack/guidelines', element: <AvatarStackGuidelinesPage /> },
      { path: '/components/avatarstack/accessibility', element: <AvatarStackAccessibilityPage /> },
      { path: '/components/counterlabel', element: <CounterLabelOverviewPage /> },
      { path: '/components/counterlabel/guidelines', element: <CounterLabelGuidelinesPage /> },
      { path: '/components/counterlabel/accessibility', element: <CounterLabelAccessibilityPage /> },
      { path: '/components/notificationbadge', element: <NotificationBadgeOverviewPage /> },
      { path: '/components/notificationbadge/guidelines', element: <NotificationBadgeGuidelinesPage /> },
      { path: '/components/notificationbadge/accessibility', element: <NotificationBadgeAccessibilityPage /> },
      { path: '/components/label', element: <LabelOverviewPage /> },
      { path: '/components/label/guidelines', element: <LabelGuidelinesPage /> },
      { path: '/components/label/accessibility', element: <LabelAccessibilityPage /> },
      { path: '/components/labelgroup', element: <LabelGroupOverviewPage /> },
      { path: '/components/labelgroup/guidelines', element: <LabelGroupGuidelinesPage /> },
      { path: '/components/labelgroup/accessibility', element: <LabelGroupAccessibilityPage /> },
      { path: '/components/blankslate', element: <BlankslateOverviewPage /> },
      { path: '/components/blankslate/guidelines', element: <BlankslateGuidelinesPage /> },
      { path: '/components/blankslate/accessibility', element: <BlankslateAccessibilityPage /> },
      { path: '/components/breadcrumbs', element: <BreadcrumbsOverviewPage /> },
      { path: '/components/breadcrumbs/guidelines', element: <BreadcrumbsGuidelinesPage /> },
      { path: '/components/breadcrumbs/accessibility', element: <BreadcrumbsAccessibilityPage /> },
      { path: '/components/pagination', element: <PaginationOverviewPage /> },
      { path: '/components/pagination/guidelines', element: <PaginationGuidelinesPage /> },
      { path: '/components/pagination/accessibility', element: <PaginationAccessibilityPage /> },
      { path: '/components/link', element: <LinkOverviewPage /> },
      { path: '/components/link/guidelines', element: <LinkGuidelinesPage /> },
      { path: '/components/link/accessibility', element: <LinkAccessibilityPage /> },
      { path: '/components/anchoredoverlay', element: <AnchoredOverlayOverviewPage /> },
      { path: '/components/anchoredoverlay/guidelines', element: <AnchoredOverlayGuidelinesPage /> },
      { path: '/components/anchoredoverlay/accessibility', element: <AnchoredOverlayAccessibilityPage /> },
      { path: '/components/confirmationdialog', element: <ConfirmationDialogOverviewPage /> },
      { path: '/components/confirmationdialog/guidelines', element: <ConfirmationDialogGuidelinesPage /> },
      { path: '/components/confirmationdialog/accessibility', element: <ConfirmationDialogAccessibilityPage /> },
      { path: '/components/dialog', element: <DialogOverviewPage /> },
      { path: '/components/dialog/guidelines', element: <DialogGuidelinesPage /> },
      { path: '/components/dialog/accessibility', element: <DialogAccessibilityPage /> },
      { path: '/components/overlay', element: <OverlayOverviewPage /> },
      { path: '/components/overlay/guidelines', element: <OverlayGuidelinesPage /> },
      { path: '/components/overlay/accessibility', element: <OverlayAccessibilityPage /> },
      { path: '/components/popover', element: <PopoverOverviewPage /> },
      { path: '/components/popover/guidelines', element: <PopoverGuidelinesPage /> },
      { path: '/components/popover/accessibility', element: <PopoverAccessibilityPage /> },
      { path: '/components/banner', element: <BannerOverviewPage /> },
      { path: '/components/banner/guidelines', element: <BannerGuidelinesPage /> },
      { path: '/components/banner/accessibility', element: <BannerAccessibilityPage /> },
      { path: '/components/inlinemessage', element: <InlineMessageOverviewPage /> },
      { path: '/components/inlinemessage/guidelines', element: <InlineMessageGuidelinesPage /> },
      { path: '/components/inlinemessage/accessibility', element: <InlineMessageAccessibilityPage /> },
      { path: '/components/progressbar', element: <ProgressBarOverviewPage /> },
      { path: '/components/progressbar/guidelines', element: <ProgressBarGuidelinesPage /> },
      { path: '/components/progressbar/accessibility', element: <ProgressBarAccessibilityPage /> },
      { path: '/components/skeletonavatar', element: <SkeletonAvatarOverviewPage /> },
      { path: '/components/skeletonavatar/guidelines', element: <SkeletonAvatarGuidelinesPage /> },
      { path: '/components/skeletonavatar/accessibility', element: <SkeletonAvatarAccessibilityPage /> },
      { path: '/components/skeletonbox', element: <SkeletonBoxOverviewPage /> },
      { path: '/components/skeletonbox/guidelines', element: <SkeletonBoxGuidelinesPage /> },
      { path: '/components/skeletonbox/accessibility', element: <SkeletonBoxAccessibilityPage /> },
      { path: '/components/skeletontext', element: <SkeletonTextOverviewPage /> },
      { path: '/components/skeletontext/guidelines', element: <SkeletonTextGuidelinesPage /> },
      { path: '/components/skeletontext/accessibility', element: <SkeletonTextAccessibilityPage /> },
      { path: '/components/spinner', element: <SpinnerOverviewPage /> },
      { path: '/components/spinner/guidelines', element: <SpinnerGuidelinesPage /> },
      { path: '/components/spinner/accessibility', element: <SpinnerAccessibilityPage /> },
      { path: '/components/token', element: <TokenOverviewPage /> },
      { path: '/components/token/guidelines', element: <TokenGuidelinesPage /> },
      { path: '/components/token/accessibility', element: <TokenAccessibilityPage /> },
      { path: '/components/toast', element: <ToastOverviewPage /> },
      { path: '/components/toast/guidelines', element: <ToastGuidelinesPage /> },
      { path: '/components/toast/accessibility', element: <ToastAccessibilityPage /> },
      { path: '/components/statcard', element: <StatCardOverviewPage /> },
      { path: '/components/statcard/guidelines', element: <StatCardGuidelinesPage /> },
      { path: '/components/statcard/accessibility', element: <StatCardAccessibilityPage /> },
      { path: '/components/card', element: <CardOverviewPage /> },
      { path: '/components/card/guidelines', element: <CardGuidelinesPage /> },
      { path: '/components/card/accessibility', element: <CardAccessibilityPage /> },
      { path: '/components/stack', element: <StackOverviewPage /> },
      { path: '/components/stack/guidelines', element: <StackGuidelinesPage /> },
      { path: '/components/stack/accessibility', element: <StackAccessibilityPage /> },
      { path: '/components/container', element: <ContainerOverviewPage /> },
      { path: '/components/container/guidelines', element: <ContainerGuidelinesPage /> },
      { path: '/components/container/accessibility', element: <ContainerAccessibilityPage /> },
      { path: '/components/splitpagelayout', element: <SplitPageLayoutOverviewPage /> },
      { path: '/components/splitpagelayout/guidelines', element: <SplitPageLayoutGuidelinesPage /> },
      { path: '/components/splitpagelayout/accessibility', element: <SplitPageLayoutAccessibilityPage /> },
      { path: '/components/pageheader', element: <PageHeaderOverviewPage /> },
      { path: '/components/pageheader/guidelines', element: <PageHeaderGuidelinesPage /> },
      { path: '/components/pageheader/accessibility', element: <PageHeaderAccessibilityPage /> },
      { path: '/components/appshell', element: <AppShellOverviewPage /> },
      { path: '/components/appshell/guidelines', element: <AppShellGuidelinesPage /> },
      { path: '/components/appshell/accessibility', element: <AppShellAccessibilityPage /> },
      { path: '/components/daterangepicker', element: <DateRangePickerOverviewPage /> },
      { path: '/components/daterangepicker/guidelines', element: <DateRangePickerGuidelinesPage /> },
      { path: '/components/daterangepicker/accessibility', element: <DateRangePickerAccessibilityPage /> },
      { path: '/components/table', element: <TableOverviewPage /> },
      { path: '/components/table/guidelines', element: <TableGuidelinesPage /> },
      { path: '/components/table/accessibility', element: <TableAccessibilityPage /> },
      { path: '/components/tooltip', element: <TooltipOverviewPage /> },
      { path: '/components/tooltip/guidelines', element: <TooltipGuidelinesPage /> },
      { path: '/components/tooltip/accessibility', element: <TooltipAccessibilityPage /> },
      { path: '/components/underlinetabs', element: <UnderlineTabsOverviewPage /> },
      { path: '/components/underlinetabs/guidelines', element: <UnderlineTabsGuidelinesPage /> },
      { path: '/components/underlinetabs/accessibility', element: <UnderlineTabsAccessibilityPage /> },
      // UnderlineNav e UnderlinePanels viraram o UnderlineTabs: os endereços antigos levam ao novo.
      ...['underlinenav', 'underlinepanels'].flatMap((old) =>
        ['', '/guidelines', '/accessibility'].map((page) => ({
          path: `/components/${old}${page}`,
          element: <Navigate to={`/components/underlinetabs${page}`} replace />,
        })),
      ),
      { path: '/components/checkboxgroup', element: <CheckboxGroupOverviewPage /> },
      { path: '/components/checkboxgroup/guidelines', element: <CheckboxGroupGuidelinesPage /> },
      { path: '/components/checkboxgroup/accessibility', element: <CheckboxGroupAccessibilityPage /> },
      { path: '/components/radiogroup', element: <RadioGroupOverviewPage /> },
      { path: '/components/radiogroup/guidelines', element: <RadioGroupGuidelinesPage /> },
      { path: '/components/radiogroup/accessibility', element: <RadioGroupAccessibilityPage /> },
      { path: '/components/textarea', element: <TextareaOverviewPage /> },
      { path: '/components/textarea/guidelines', element: <TextareaGuidelinesPage /> },
      { path: '/components/textarea/accessibility', element: <TextareaAccessibilityPage /> },
      { path: '/components/textinputwithtokens', element: <TextInputWithTokensOverviewPage /> },
      { path: '/components/textinputwithtokens/guidelines', element: <TextInputWithTokensGuidelinesPage /> },
      { path: '/components/textinputwithtokens/accessibility', element: <TextInputWithTokensAccessibilityPage /> },
      { path: '/components/toggleswitch', element: <ToggleSwitchOverviewPage /> },
      { path: '/components/toggleswitch/guidelines', element: <ToggleSwitchGuidelinesPage /> },
      { path: '/components/toggleswitch/accessibility', element: <ToggleSwitchAccessibilityPage /> },
      { path: '*', element: <Placeholder /> },
    ],
  },
])
