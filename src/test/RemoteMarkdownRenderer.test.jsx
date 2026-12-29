import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import RemoteMarkdownRenderer from '../utils/RemoteMarkdownRenderer.jsx'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('RemoteMarkdownRenderer', () => {
  it('fetches a GitHub README and renders markdown with relative links and images', async () => {
    const fetch = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => '# Example\n\n[Details](docs/info.md) [Section](#section)\n\n![Picture](images/pic.png) ![](empty.png)\n\nInline `code`.\n\n```js\nconst value = `hello`;\n```',
    })
    vi.stubGlobal('fetch', fetch)

    const { container } = render(<RemoteMarkdownRenderer readmeUrl="https://github.com/owner/repo/blob/main/README.md" imageClassName="article-image" />)

    expect(screen.getByRole('status')).toHaveTextContent('Loading')
    expect(await screen.findByRole('heading', { name: 'Example' })).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith(
      'https://raw.githubusercontent.com/owner/repo/main/README.md',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
    expect(screen.getByRole('link', { name: 'Details' })).toHaveAttribute('href', 'https://github.com/owner/repo/blob/main/docs/info.md')
    expect(screen.getByRole('link', { name: 'Section' })).toHaveAttribute('href', '#section')
    expect(screen.getByAltText('Picture')).toHaveAttribute('src', 'https://raw.githubusercontent.com/owner/repo/main/images/pic.png')
    expect(screen.getByAltText('Picture')).toHaveClass('article-image')
    expect(container.querySelector('pre code')).toHaveTextContent('const value = `hello`;')
    expect(container.querySelector('img[alt=""]')).toHaveAttribute('src', 'https://raw.githubusercontent.com/owner/repo/main/empty.png')
    expect(screen.getByText('code').tagName).toBe('CODE')
  })

  it('supports raw GitHub and other Markdown URLs', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      text: async () => '[Details](details.md)',
    }))
    const { rerender } = render(<RemoteMarkdownRenderer readmeUrl="https://raw.githubusercontent.com/owner/repo/main/README.md" />)
    expect(await screen.findByRole('link', { name: 'Details' })).toHaveAttribute('href', 'https://github.com/owner/repo/blob/main/details.md')

    rerender(<RemoteMarkdownRenderer readmeUrl="https://example.com/docs/README.md" />)
    await waitFor(() => expect(screen.getByRole('link', { name: 'Details' })).toHaveAttribute('href', 'https://example.com/docs/details.md'))
  })

  it('renders sanitized HTML images with relative URLs and preserves code examples', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      text: async () => [
        '<div style="text-align:center">',
        '  <img src="images/01.png" width="50%" alt="rt95 remote control gui" onerror="alert(1)">',
        '  <img src="images/02.png" height="120" alt="second image">',
        '</div>',
        '',
        'An inline <img src="images/03.png" alt="inline image"> image.',
        '',
        '```html',
        '<img src="example.png" alt="code example">',
        '```',
        '',
        '<script>alert(1)</script>',
        '<img src="javascript:alert(1)" alt="unsafe image">',
      ].join('\n'),
    }))

    const { container } = render(<RemoteMarkdownRenderer readmeUrl="https://github.com/owner/repo/blob/main/README.md" imageClassName="article-image" />)
    const image = await screen.findByAltText('rt95 remote control gui')
    expect(image).toHaveAttribute('src', 'https://raw.githubusercontent.com/owner/repo/main/images/01.png')
    expect(image).toHaveAttribute('width', '50%')
    expect(image).toHaveClass('article-image')
    expect(image).not.toHaveAttribute('onerror')
    expect(image.parentElement).toHaveStyle({ textAlign: 'center' })
    expect(screen.getByAltText('second image')).toHaveAttribute('height', '120')
    expect(screen.getByAltText('inline image')).toHaveAttribute('src', 'https://raw.githubusercontent.com/owner/repo/main/images/03.png')
    expect(screen.queryByAltText('code example')).not.toBeInTheDocument()
    expect(container.querySelector('pre code')).toHaveTextContent('<img src="example.png" alt="code example">')
    expect(container.querySelector('script')).not.toBeInTheDocument()
    expect(screen.getByAltText('unsafe image')).not.toHaveAttribute('src', 'javascript:alert(1)')
  })

  it('shows fetch and HTTP errors', async () => {
    const fetch = vi.fn()
      .mockResolvedValueOnce({ ok: false, status: 404 })
      .mockRejectedValueOnce(new Error('Network failed'))
    vi.stubGlobal('fetch', fetch)
    const { rerender } = render(<RemoteMarkdownRenderer readmeUrl="https://example.com/missing.md" />)
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 404')

    rerender(<RemoteMarkdownRenderer readmeUrl="https://example.com/offline.md" />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Network failed')
  })

  it('handles non-Error rejections and GitHub URLs that are not file links', async () => {
    const fetch = vi.fn()
      .mockRejectedValueOnce('Access denied')
      .mockResolvedValue({ ok: true, text: async () => '# Loaded' })
    vi.stubGlobal('fetch', fetch)
    const { rerender } = render(<RemoteMarkdownRenderer readmeUrl="https://github.com/owner/repo" />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Access denied')
    expect(fetch.mock.calls[0][0]).toBe('https://github.com/owner/repo')

    rerender(<RemoteMarkdownRenderer readmeUrl="https://raw.githubusercontent.com/owner" />)
    expect(await screen.findByRole('heading', { name: 'Loaded' })).toBeInTheDocument()
    expect(fetch.mock.calls[1][0]).toBe('https://raw.githubusercontent.com/owner')
  })

  it('ignores a rejected request after unmounting', async () => {
    let rejectRequest
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolve, reject) => { rejectRequest = reject })))
    const { unmount } = render(<RemoteMarkdownRenderer readmeUrl="https://example.com/README.md" />)
    unmount()
    rejectRequest(new Error('Aborted'))
    await Promise.resolve()
  })

  it('does not display an outdated response after the URL changes', async () => {
    let finishFirst
    const fetch = vi.fn()
      .mockImplementationOnce(() => new Promise(resolve => { finishFirst = resolve }))
      .mockResolvedValueOnce({ ok: true, text: async () => '# New README' })
    vi.stubGlobal('fetch', fetch)
    const { rerender } = render(<RemoteMarkdownRenderer readmeUrl="https://example.com/old.md" />)
    const oldSignal = fetch.mock.calls[0][1].signal

    rerender(<RemoteMarkdownRenderer readmeUrl="https://example.com/new.md" />)
    expect(oldSignal.aborted).toBe(true)
    expect(await screen.findByRole('heading', { name: 'New README' })).toBeInTheDocument()
    finishFirst({ ok: true, text: async () => '# Old README' })
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'Old README' })).not.toBeInTheDocument())
  })
})
