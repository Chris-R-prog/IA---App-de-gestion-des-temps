import { Select } from '../ui/Select'

export function ProjectSelector({ projects, selectedProjectId, onChange, disabled = false }) {
  const options = [
    { label: disabled ? 'Select a client first' : 'Select a project', value: '' },
    ...projects.map((project) => ({
      label: project.name,
      value: String(project.id),
    })),
  ]

  return (
    <Select
      label="Project"
      options={options}
      value={selectedProjectId}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
    />
  )
}
