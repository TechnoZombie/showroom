import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import RT95RemoteController from '../components/RT95RemoteController.jsx'

describe('RT95RemoteController', () => {
  it('renders its repository links, badge, and remote README', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      text: async () => '# RT-95 Remote Controller',
    }))
    vi.spyOn(window, 'open').mockImplementation(() => null)

    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <RT95RemoteController />
      </MemoryRouter>,
    )

    expect(screen.getByRole('status')).toHaveTextContent('Loading README')
    expect(screen.getByAltText('python badge')).toHaveAttribute(
      'src',
      'https://img.shields.io/badge/python-yellow?logo=python',
    )
    expect(screen.getByAltText('GitHub last commit')).toHaveAttribute(
      'src',
      'https://img.shields.io/github/last-commit/TechnoZombie/rt95_remote_controller',
    )

    await user.click(screen.getByRole('button', { name: /view on github/i }))
    expect(window.open).toHaveBeenCalledWith(
      'https://github.com/TechnoZombie/rt95_remote_controller',
      '_blank',
      'noopener,noreferrer',
    )

    expect(await screen.findByRole('heading', { name: 'RT-95 Remote Controller' })).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith(
      'https://raw.githubusercontent.com/TechnoZombie/rt95_remote_controller/master/README.md',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
  })
})
