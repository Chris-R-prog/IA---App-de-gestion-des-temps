import { Select } from '../ui/Select'

export function ClientSelector({ clients, selectedClientId, onChange, disabled = false }) {
  const options = [
    { label: 'Select a client', value: '' },
    ...clients.map((client) => ({
      label: client.hourlyRate ? `${client.name} - ${client.hourlyRate}/h` : client.name,
      value: String(client.id),
    })),
  ]

  return (
    <Select
      label="Client"
      options={options}
      value={selectedClientId}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
    />
  )
}
