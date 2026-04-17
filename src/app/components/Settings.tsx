import { Building2, CreditCard, Bell, Shield, Users, Calendar } from "lucide-react";

export function Settings() {
  const settingsSections = [
    {
      name: "Company Information",
      icon: Building2,
      description: "Manage your company details and legal information",
      fields: [
        { label: "Company Name", value: "Acme Corporation" },
        { label: "Tax ID (EIN)", value: "12-3456789" },
        { label: "Address", value: "123 Business St, Suite 100, San Francisco, CA 94105" },
        { label: "Phone", value: "(555) 123-4567" },
      ],
    },
    {
      name: "Payroll Settings",
      icon: Calendar,
      description: "Configure payroll schedules and processing",
      fields: [
        { label: "Pay Frequency", value: "Bi-weekly" },
        { label: "Pay Day", value: "Every other Friday" },
        { label: "Overtime Rate", value: "1.5x regular rate" },
        { label: "Default Tax Year", value: "2026" },
      ],
    },
    {
      name: "Payment Methods",
      icon: CreditCard,
      description: "Manage bank accounts and payment options",
      fields: [
        { label: "Primary Account", value: "Business Checking ****1234" },
        { label: "Backup Account", value: "Payroll Account ****5678" },
        { label: "Direct Deposit", value: "Enabled" },
        { label: "Check Printing", value: "Disabled" },
      ],
    },
    {
      name: "Notifications",
      icon: Bell,
      description: "Configure email and system notifications",
      fields: [
        { label: "Payroll Reminders", value: "3 days before" },
        { label: "Failed Payments", value: "Immediate" },
        { label: "New Employee", value: "Email notification" },
        { label: "Reports Ready", value: "Email notification" },
      ],
    },
    {
      name: "User Management",
      icon: Users,
      description: "Manage user access and permissions",
      fields: [
        { label: "Active Users", value: "5" },
        { label: "Admin Users", value: "2" },
        { label: "Two-Factor Auth", value: "Required" },
        { label: "Session Timeout", value: "30 minutes" },
      ],
    },
    {
      name: "Security",
      icon: Shield,
      description: "Security and compliance settings",
      fields: [
        { label: "Data Encryption", value: "AES-256 Enabled" },
        { label: "Audit Logging", value: "Enabled" },
        { label: "IP Restrictions", value: "Not configured" },
        { label: "Backup Frequency", value: "Daily at 2:00 AM" },
      ],
    },
  ];

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manage your payroll system configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {settingsSections.map((section, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <section.icon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">{section.name}</h3>
                </div>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                  Edit
                </button>
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{section.description}</p>
            </div>
            <div className="px-6 py-4">
              <dl className="space-y-3">
                {section.fields.map((field, fieldIndex) => (
                  <div key={fieldIndex} className="flex justify-between items-start">
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{field.label}</dt>
                    <dd className="text-sm text-gray-900 dark:text-white text-right max-w-xs">{field.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900">
          Save All Changes
        </button>
        <button className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900">
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
