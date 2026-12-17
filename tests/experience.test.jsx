import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderPage } from './helpers';

describe.each([
  ['es', 'Explorar Panamá en el mapa', 'Ir al sitio de Panamá', 'Panamá', 'Ciudad de Panamá'],
  ['en', 'Explore Panama on the map', 'Visit the Panama site', 'Panama', 'Panama City'],
])('Regional map in %s', (language, buttonLabel, visitLabel, country, city) => {
  it('supports focus, hover and touch-style selection before visiting a country', async () => {
    const user = userEvent.setup();
    renderPage(`/${language}/`, language);
    const map = screen.getByRole('button', { name: buttonLabel });
    expect(map).toHaveAttribute('aria-pressed', 'false');
    fireEvent.focus(map);
    expect(map).toHaveAttribute('aria-pressed', 'true');
    const card = screen.getByRole('link', { name: visitLabel });
    expect(card).toHaveAttribute('href', `/${language}/panama/`);
    expect(card.parentElement).toHaveTextContent(city);
    fireEvent.mouseEnter(screen.getByRole('button', { name: /Guatemala.*mapa|Guatemala.*map/i }));
    expect(map).toHaveAttribute('aria-pressed', 'false');
    await user.click(map);
    expect(map).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('link', { name: visitLabel }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(country);
  });
});

it.each([
  [
    'es',
    '¿Cómo podemos ayudarte?',
    ['Explorar el catálogo', 'Simular un pedido', 'Hacer una consulta', 'Conversar con el equipo'],
  ],
  [
    'en',
    'How can we help?',
    ['Explore the catalog', 'Simulate an order', 'Ask a question', 'Contact the team'],
  ],
])('shows usable Guatemala service links in %s', (language, heading, labels) => {
  renderPage(`/${language}/guatemala/`, language);
  const section = screen.getByRole('region', { name: heading });
  for (const [index, page] of ['productos', 'pedidos', 'consultas', 'contacto'].entries()) {
    expect(within(section).getByRole('link', { name: new RegExp(labels[index]) })).toHaveAttribute(
      'href',
      `/${language}/guatemala/${page}/`,
    );
  }
  expect(
    screen.getByText(
      language === 'es' ? 'Una red que empieza cerca.' : 'A network that starts close to home.',
    ),
  ).toBeInTheDocument();
});

it('shows an illustrative three-step journey and locally sourced images', () => {
  renderPage('/es/');
  const journey = screen.getByRole('region', { name: 'Cada conexión acerca la salud.' });
  expect(within(journey).getAllByRole('heading', { level: 3 })).toHaveLength(3);
  expect(within(journey).getAllByRole('img')).toHaveLength(3);
  expect(within(journey).getByText(/Recorrido e imágenes de muestra/)).toBeInTheDocument();
});
