import React, { useState } from 'react';

type ColorMode = 'light' | 'dark' | 'auto';

interface ThemeOption {
  id: string;
  name: string;
  hex: string;
}

const THEME_COLORS: ThemeOption[] = [
  { id: 'slate', name: 'Slate', hex: '#7C8696' },
  { id: 'indigo', name: 'Indigo', hex: '#5246E5' },
  { id: 'blue', name: 'Blue', hex: '#2B83F6' },
  { id: 'purple', name: 'Purple', hex: '#883CE0' },
  { id: 'pink', name: 'Pink', hex: '#DA3B8D' },
  { id: 'orange', name: 'Orange', hex: '#EC6A2C' },
  { id: 'amber', name: 'Amber', hex: '#D99426' },
  { id: 'emerald', name: 'Emerald', hex: '#3DA280' },
];

const SettingPage: React.FC = () => {
  // Profile State
  const [fullName, setFullName] = useState('Thulab Creat');
  const [email, setEmail] = useState('aminalfarisi.id@gmail.com');
  const [isEditingEmail, setIsEditingEmail] = useState(false);

  // 2FA State
  const [sms2FA, setSms2FA] = useState(false);
  const [totp2FA, setTotp2FA] = useState(false);

  // Appearance State
  const [selectedTheme, setSelectedTheme] = useState<string>('emerald');
  const [colorMode, setColorMode] = useState<ColorMode>('light');
  const [highContrast, setHighContrast] = useState(false);

  const activeAccentHex =
    THEME_COLORS.find((t) => t.id === selectedTheme)?.hex || '#3DA280';

  return (
    <section
      aria-labelledby="setting-page-title"
      className="text-[#111827] font-sans"
    >
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <h1
          id="setting-page-title"
          className="text-[24px] font-semibold tracking-[-0.02em] text-[#111827] sm:text-[26px] mb-6"
        >
          Preferences
        </h1>

        {/* PROFILE */}
        <div className="mb-8">
          <div className="mb-3">
            <h2 className="text-[15px] font-medium text-[#111827]">Profile</h2>
            <p className="text-[13px] text-[#6b7280] mt-0.5">
              Your personal information and account security settings.
            </p>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-xl divide-y divide-[#f0f1f3]">
            {/* Avatar Row */}
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-[14px] font-medium text-[#111827]">Avatar</p>
                <p className="text-[13px] text-[#6b7280] mt-0.5">{fullName}</p>
              </div>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border border-black/10"
                style={{ backgroundColor: activeAccentHex }}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
            </div>

            {/* Full Name Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4">
              <label
                htmlFor="full-name-input"
                className="text-[14px] font-medium text-[#111827]"
              >
                Full Name
              </label>
              <div className="relative w-full sm:w-[280px]">
                <span className="absolute inset-y-0 left-3 flex items-center text-[#9ca3af]">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                </span>
                <input
                  id="full-name-input"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#f9fafb] border border-[#e5e7eb] focus:border-[#9ca3af] focus:bg-white focus:outline-none rounded-lg pl-9 pr-3 py-1.5 text-[13px] text-[#111827] transition"
                />
              </div>
            </div>

            {/* Email Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4">
              <span className="text-[14px] font-medium text-[#111827]">
                Email
              </span>
              <div className="flex items-center gap-3">
                {isEditingEmail ? (
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-[#f9fafb] border border-[#e5e7eb] focus:border-[#9ca3af] focus:bg-white focus:outline-none rounded-lg px-3 py-1 text-[13px] text-[#111827]"
                  />
                ) : (
                  <span className="text-[13px] text-[#374151]">{email}</span>
                )}
                <button
                  type="button"
                  onClick={() => setIsEditingEmail(!isEditingEmail)}
                  className="px-3 py-1.5 text-[12px] font-medium text-[#374151] bg-[#f9fafb] hover:bg-[#f3f4f6] border border-[#e5e7eb] rounded-md transition"
                >
                  {isEditingEmail ? 'Save' : 'Edit'}
                </button>
              </div>
            </div>

            {/* Password Row */}
            <div className="flex items-center justify-between px-6 py-4">
              <span className="text-[14px] font-medium text-[#111827]">
                Password
              </span>
              <button
                type="button"
                onClick={() => alert('Open change password modal')}
                className="px-3 py-1.5 text-[12px] font-medium text-[#374151] bg-[#f9fafb] hover:bg-[#f3f4f6] border border-[#e5e7eb] rounded-md transition"
              >
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* Auth 2FA */}
        <div className="mb-8">
          <div className="mb-3">
            <h2 className="text-[15px] font-medium text-[#111827]">
              Two-factor authentication (2FA)
            </h2>
            <p className="text-[13px] text-[#6b7280] mt-0.5">
              Keep your account secure by enabling 2FA via SMS or an authenticator app.
            </p>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-xl divide-y divide-[#f0f1f3]">
            {/* SMS 2FA */}
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[14px] font-medium text-[#111827]">
                    Text message (SMS)
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-medium rounded bg-[#ecfdf5] text-[#047857] border border-[#a7f3d0]">
                    Business
                  </span>
                </div>
                <p className="text-[13px] text-[#6b7280] mt-1">
                  Receive a one-time passcode via SMS each time you log in.
                </p>
              </div>

              <ToggleSwitch
                checked={sms2FA}
                onChange={setSms2FA}
                accentColor={activeAccentHex}
                label="Toggle SMS 2FA"
              />
            </div>

            {/* Authenticator App (TOTP) */}
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="text-[14px] font-medium text-[#111827]">
                  Authenticator app (TOTP)
                </p>
                <p className="text-[13px] text-[#6b7280] mt-1">
                  Use an app to receive a temporary one-time passcode each time you log in.
                </p>
              </div>

              <ToggleSwitch
                checked={totp2FA}
                onChange={setTotp2FA}
                accentColor={activeAccentHex}
                label="Toggle Authenticator App 2FA"
              />
            </div>
          </div>
        </div>

        {/* APPEARANCE */}
        <div>
          <div className="mb-3">
            <h2 className="text-[15px] font-medium text-[#111827]">
              Appearance
            </h2>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-xl divide-y divide-[#f0f1f3]">
            {/* Theme Color */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5">
              <div>
                <p className="text-[14px] font-medium text-[#111827]">
                  Theme color
                </p>
                <p className="text-[13px] text-[#6b7280] mt-0.5">
                  Choose a preferred theme for the app.
                </p>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {THEME_COLORS.map((theme) => {
                  const isSelected = selectedTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      aria-label={`Select ${theme.name} theme`}
                      onClick={() => setSelectedTheme(theme.id)}
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition ${
                        isSelected ? 'ring-2 ring-offset-2 ring-offset-white' : ''
                      }`}
                      style={{
                        boxShadow: isSelected ? `0 0 0 1.5px ${theme.hex}` : undefined,
                      }}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full block"
                        style={{ backgroundColor: theme.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Mode */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-6 py-5">
              <div className="max-w-xs">
                <p className="text-[14px] font-medium text-[#111827]">
                  Color mode
                </p>
                <p className="text-[13px] text-[#6b7280] mt-1 leading-relaxed">
                  Choose light or dark mode, or switch your mode automatically based on your system settings.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <ColorModeCard
                  mode="light"
                  label="Light"
                  selected={colorMode === 'light'}
                  accentColor={activeAccentHex}
                  onSelect={() => setColorMode('light')}
                />
                <ColorModeCard
                  mode="dark"
                  label="Dark"
                  selected={colorMode === 'dark'}
                  accentColor={activeAccentHex}
                  onSelect={() => setColorMode('dark')}
                />
                <ColorModeCard
                  mode="auto"
                  label="Auto"
                  selected={colorMode === 'auto'}
                  accentColor={activeAccentHex}
                  onSelect={() => setColorMode('auto')}
                />
              </div>
            </div>

            {/* High Contrast Mode */}
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="text-[14px] font-medium text-[#111827]">
                  High contrast mode
                </p>
                <p className="text-[13px] text-[#6b7280] mt-0.5">
                  High contrast for increased accessibility.
                </p>
              </div>

              <ToggleSwitch
                checked={highContrast}
                onChange={setHighContrast}
                accentColor={activeAccentHex}
                label="Toggle High Contrast Mode"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// SUB Component: ToggleSwitch
interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  accentColor: string;
  label: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  accentColor,
  label,
}) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none"
      style={{
        backgroundColor: checked ? accentColor : '#d1d5db',
      }}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
};

interface ColorModeCardProps {
  mode: ColorMode;
  label: string;
  selected: boolean;
  accentColor: string;
  onSelect: () => void;
}

const ColorModeCard: React.FC<ColorModeCardProps> = ({
  mode,
  label,
  selected,
  accentColor,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex flex-col items-center gap-2 focus:outline-none group"
    >
      <div
        className="w-28 sm:w-36 h-20 sm:h-24 rounded-lg overflow-hidden border-2 transition-all p-2 flex gap-2"
        style={{
          borderColor: selected ? accentColor : '#e5e7eb',
          backgroundColor:
            mode === 'light' ? '#f3f4f6' : mode === 'dark' ? '#18181b' : '#18181b',
          backgroundImage:
            mode === 'auto'
              ? 'linear-gradient(90deg, #f3f4f6 50%, #18181b 50%)'
              : undefined,
        }}
      >
        {/* Mini Sidebar Wireframe */}
        <div
          className={`w-1/4 h-full rounded p-1.5 flex flex-col gap-1.5 ${
            mode === 'light' || mode === 'auto'
              ? 'bg-white shadow-xs'
              : 'bg-[#222225]'
          }`}
        >
          <span
            className="h-1.5 w-full rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="h-1.5 w-3/4 rounded-full bg-gray-400/40" />
          <span className="h-1.5 w-2/3 rounded-full bg-gray-400/40" />
        </div>

        {/* Mini Content Wireframe */}
        <div className="flex-1 h-full flex flex-col justify-center gap-2 px-1">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span className="h-1.5 w-12 rounded-full bg-gray-400/50" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gray-400/40 shrink-0" />
            <span className="h-1.5 w-16 rounded-full bg-gray-400/30" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gray-400/40 shrink-0" />
            <span className="h-1.5 w-10 rounded-full bg-gray-400/30" />
          </div>
        </div>
      </div>

      <span
        className={`text-[12px] font-medium ${
          selected ? 'text-[#111827]' : 'text-[#6b7280] group-hover:text-[#111827]'
        }`}
      >
        {label}
      </span>
    </button>
  );
};

export default SettingPage;