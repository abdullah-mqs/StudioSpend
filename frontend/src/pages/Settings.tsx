import SettingsHeader from "../components/settings/SettingsHeader"
import StudioInfo from "../components/settings/StudioInfo"
import StudioPreferences from "../components/settings/StudioPreferences"

export default function Settings() {
  return (
    // Natural page scroll ke liye 'h-full' nahi diya.
    // 'max-w-5xl' lagaya hai taake bari screens par content center mein aur readable lage.
    <div class="flex w-full flex-col gap-6 pb-6 max-w-5xl mx-auto">

      {/* 1. Page Header */}
      <SettingsHeader />

      {/* 2. Studio Information Form */}
      <StudioInfo />

      {/* 3. Preferences & Toggles */}
      <StudioPreferences />

    </div>
  )
}
