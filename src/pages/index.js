'use client';

import React, { useState } from 'react';
import Button from './components/Button';
import Card from './components/Card';
import Badge from './components/Badge';
import Alert from './components/Alert';
import Input from './Components/Input';
import Avatar, { AvatarGroup } from './components/Avatar';
import Modal from './components/Modal';
import Tooltip from './components/Tooltip';

const Section = ({ id, title, children }) => (
  <section id={id} className="mb-16 scroll-mt-24">
    <div className="flex items-center gap-4 mb-8">
      <h2 className="text-2xl font-bold text-[var(--text-primary)]">{title}</h2>
      <div className="flex-1 h-px bg-[var(--border)]" />
    </div>
    {children}
  </section>
);

const Row = ({ label, children }) => (
  <div className="mb-6">
    {label && <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest mb-3">{label}</p>}
    <div className="flex flex-wrap items-center gap-3">{children}</div>
  </div>
);

const navItems = ['Button', 'Card', 'Badge', 'Alert', 'Input', 'Avatar', 'Modal', 'Tooltip'];

export default function ShowcasePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [searchVal, setSearchVal] = useState('');

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-[var(--border)] px-6 py-20 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,111,255,0.15),transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-2)] border border-[var(--border)] mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-[var(--text-secondary)] font-medium">8 Components · Next.js · Tailwind CSS</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-[var(--text-primary)] mb-4 leading-tight">
            UI Component
            <span className="text-[var(--accent)]"> Library</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-xl mx-auto">
            A collection of reusable, customizable React components. Built with Next.js, Tailwind CSS, and a dark-first design system.
          </p>
        </div>
      </header>

      {/* Nav */}
      <nav className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md px-6">
        <div className="max-w-6xl mx-auto flex items-center gap-1 overflow-x-auto py-3">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-4 py-1.5 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)] transition-all whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-16">

        {/* ── BUTTON ── */}
        <Section id="button" title="Button">
          <Card variant="default">
            <Row label="Solid variants">
              {['primary', 'secondary', 'success', 'danger', 'ghost'].map(c => (
                <Button key={c} color={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</Button>
              ))}
            </Row>
            <Row label="Outline variants">
              {['primary', 'secondary', 'danger', 'success'].map(c => (
                <Button key={c} variant="outline" color={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</Button>
              ))}
            </Row>
            <Row label="Sizes">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </Row>
            <Row label="States">
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
              <Button fullWidth className="max-w-xs">Full Width</Button>
            </Row>
          </Card>
        </Section>

        {/* ── CARD ── */}
        <Section id="card" title="Card">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { variant: 'default', label: 'Default' },
              { variant: 'elevated', label: 'Elevated' },
              { variant: 'outlined', label: 'Outlined' },
              { variant: 'ghost', label: 'Ghost' },
              { variant: 'glass', label: 'Glass' },
            ].map(({ variant, label }) => (
              <Card key={variant} variant={variant} hoverable>
                <Card.Header>
                  <Card.Title>{label} Card</Card.Title>
                </Card.Header>
                <Card.Body>This card uses the <code className="text-xs bg-[var(--surface)] px-1 py-0.5 rounded text-[var(--accent)]">variant="{variant}"</code> prop. Hover to see the lift effect.</Card.Body>
                <Card.Footer>
                  <Badge color="primary" dot>{label}</Badge>
                </Card.Footer>
              </Card>
            ))}
          </div>
        </Section>

        {/* ── BADGE ── */}
        <Section id="badge" title="Badge">
          <Card>
            <Row label="Colors">
              {['primary', 'success', 'danger', 'warning', 'info', 'neutral', 'pink'].map(c => (
                <Badge key={c} color={c}>{c}</Badge>
              ))}
            </Row>
            <Row label="With dot indicator">
              {['primary', 'success', 'danger', 'warning'].map(c => (
                <Badge key={c} color={c} dot>{c}</Badge>
              ))}
            </Row>
            <Row label="Pill shape">
              {['primary', 'success', 'danger', 'info'].map(c => (
                <Badge key={c} color={c} pill>Pill</Badge>
              ))}
            </Row>
            <Row label="Sizes">
              <Badge size="sm">Small</Badge>
              <Badge size="md">Medium</Badge>
              <Badge size="lg">Large</Badge>
            </Row>
          </Card>
        </Section>

        {/* ── ALERT ── */}
        <Section id="alert" title="Alert">
          <div className="flex flex-col gap-3">
            <Alert type="info" title="Information" dismissible>This is an informational message. You can dismiss it by clicking the × button.</Alert>
            <Alert type="success" title="Success!" dismissible>Your changes have been saved successfully.</Alert>
            <Alert type="warning" title="Warning" dismissible>Your session is about to expire in 5 minutes.</Alert>
            <Alert type="danger" title="Error" dismissible>Something went wrong. Please try again later.</Alert>
            <Alert type="info">This is an alert without a title — just the message.</Alert>
          </div>
        </Section>

        {/* ── INPUT ── */}
        <Section id="input" title="Input">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Default" placeholder="Enter text…" value={inputVal} onChange={e => setInputVal(e.target.value)} helperText="Helper text goes here" />
            <Input label="With prefix & suffix" placeholder="Amount" prefix="$" suffix="USD" />
            <Input label="Filled variant" placeholder="Filled style" variant="filled" />
            <Input label="Ghost variant" placeholder="Ghost style" variant="ghost" />
            <Input label="Error state" placeholder="Enter email" error="Please enter a valid email address" />
            <Input label="Search" placeholder="Search…" prefix="🔍" value={searchVal} onChange={e => setSearchVal(e.target.value)} />
            <Input label="Password" type="password" placeholder="Enter password" />
            <Input label="Disabled" placeholder="Disabled input" disabled />
          </div>
        </Section>

        {/* ── AVATAR ── */}
        <Section id="avatar" title="Avatar">
          <Card>
            <Row label="Sizes">
              {['xs', 'sm', 'md', 'lg', 'xl'].map(s => (
                <Avatar key={s} name="Alex Morgan" size={s} />
              ))}
            </Row>
            <Row label="With image">
              <Avatar src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" name="Felix" size="lg" />
              <Avatar src="https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka" name="Aneka" size="lg" />
              <Avatar src="https://api.dicebear.com/9.x/avataaars/svg?seed=Milo" name="Milo" size="lg" />
            </Row>
            <Row label="Status indicators">
              {['online', 'offline', 'busy', 'away'].map(s => (
                <div key={s} className="flex flex-col items-center gap-1">
                  <Avatar name={s} size="md" status={s} />
                  <span className="text-[10px] text-[var(--text-muted)]">{s}</span>
                </div>
              ))}
            </Row>
            <Row label="Square shape">
              {['Alex', 'Sam', 'Jordan', 'Taylor'].map(n => (
                <Avatar key={n} name={n} size="md" shape="square" />
              ))}
            </Row>
            <Row label="Avatar group">
              <AvatarGroup
                size="md"
                avatars={[
                  { name: 'Alice Kim' },
                  { name: 'Bob Chen' },
                  { name: 'Carol Day' },
                  { name: 'Dave West' },
                  { name: 'Eva Moss' },
                  { name: 'Frank Lee' },
                ]}
                max={4}
              />
            </Row>
          </Card>
        </Section>

        {/* ── MODAL ── */}
        <Section id="modal" title="Modal">
          <Card>
            <Row label="Modal variants">
              <Button onClick={() => setModalOpen(true)}>Open Info Modal</Button>
              <Button color="danger" onClick={() => setConfirmModal(true)}>Open Confirm Modal</Button>
            </Row>

            <Modal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Component Details"
              size="md"
              footer={
                <>
                  <Button variant="outline" color="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                  <Button onClick={() => setModalOpen(false)}>Confirm</Button>
                </>
              }
            >
              <p className="mb-4">This modal accepts <strong className="text-[var(--text-primary)]">title</strong>, <strong className="text-[var(--text-primary)]">size</strong>, <strong className="text-[var(--text-primary)]">footer</strong>, and <strong className="text-[var(--text-primary)]">closeOnBackdrop</strong> props.</p>
              <p>Press <kbd className="px-2 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--border)] text-xs">Esc</kbd> or click the backdrop to close.</p>
            </Modal>

            <Modal
              isOpen={confirmModal}
              onClose={() => setConfirmModal(false)}
              title="Confirm Deletion"
              size="sm"
              footer={
                <>
                  <Button variant="outline" color="secondary" onClick={() => setConfirmModal(false)}>Cancel</Button>
                  <Button color="danger" onClick={() => setConfirmModal(false)}>Delete</Button>
                </>
              }
            >
              <p>Are you sure you want to delete this item? This action cannot be undone.</p>
            </Modal>
          </Card>
        </Section>

        {/* ── TOOLTIP ── */}
        <Section id="tooltip" title="Tooltip">
          <Card>
            <Row label="Positions">
              {['top', 'bottom', 'left', 'right'].map(p => (
                <Tooltip key={p} content={`Tooltip on ${p}`} position={p}>
                  <Button variant="outline" color="secondary" size="sm">{p}</Button>
                </Tooltip>
              ))}
            </Row>
            <Row label="With rich content">
              <Tooltip content="View profile settings" position="top">
                <Avatar name="Jane Doe" size="md" status="online" />
              </Tooltip>
              <Tooltip content="Copy to clipboard" position="right">
                <Button size="sm" variant="outline" color="primary">Copy</Button>
              </Tooltip>
              <Tooltip content="This badge marks premium content" position="bottom">
                <Badge color="warning" dot>Premium</Badge>
              </Tooltip>
            </Row>
          </Card>
        </Section>

      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] text-center py-10 text-[var(--text-muted)] text-sm">
        <p>UI Component Library · Built with Next.js & Tailwind CSS</p>
      </footer>
    </div>
  );
}