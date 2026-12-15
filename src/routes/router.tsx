import { createBrowserRouter } from 'react-router-dom'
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
import { FormsPage } from '../pages/UIPatterns/Forms/FormsPage.tsx'
import { SavingPage } from '../pages/UIPatterns/Saving/SavingPage.tsx'
import { LoadingPage } from '../pages/UIPatterns/Loading/LoadingPage.tsx'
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
import { ComponentsPage } from '../pages/Components/Overview/ComponentsPage.tsx'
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
      { path: '/patterns/data-visualization', element: <DataVisualizationPage /> },
      { path: '/patterns/navigation', element: <NavigationPage /> },
      { path: '/patterns/notification-messaging', element: <NotificationMessagingPage /> },
      { path: '/patterns/loading', element: <LoadingPage /> },
      { path: '/patterns/saving', element: <SavingPage /> },
      { path: '/patterns/forms', element: <FormsPage /> },
      { path: '/primitives/color', element: <ColorPage /> },
      { path: '/primitives/size', element: <SizePage /> },
      { path: '/primitives/typography', element: <TypographyPage /> },
      { path: '/primitives/token-names', element: <TokenNamesPage /> },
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
