import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { UITest, useTest } from './index';

describe('UITest Component', () => {
  it('renders input, words list, and validity status', () => {
    const words = ['casa', 'carro'];
    const value = '';
    const onChange = vi.fn();
    const valid = false;

    render(<UITest value={value} onChange={onChange} valid={valid} words={words} />);

    // Verifica se o input está presente
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue('');

    // Verifica se as palavras são exibidas
    expect(screen.getByText('casa, carro')).toBeInTheDocument();

    // Verifica o status de validade
    expect(screen.getByText('invalid')).toBeInTheDocument();
  });

  it('calls onChange when input value changes', () => {
    const words = ['casa', 'carro'];
    const value = '';
    const onChange = vi.fn();
    const valid = false;

    render(<UITest value={value} onChange={onChange} valid={valid} words={words} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'casa' } });

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('displays valid when valid is true', () => {
    const words = ['casa', 'carro'];
    const value = 'casa';
    const onChange = vi.fn();
    const valid = true;

    render(<UITest value={value} onChange={onChange} valid={valid} words={words} />);

    expect(screen.getByText('valid')).toBeInTheDocument();
  });
});

describe('useTest Hook', () => {
  it('initializes with empty value and invalid state', () => {
    const words = ['casa', 'carro'];

    const { result } = renderHook(() => useTest({ words }));

    expect(result.current.value).toBe('');
    expect(result.current.valid).toBe(false);
  });

  it('updates value and sets valid to true when input contains a word from words', () => {
    const words = ['casa', 'carro'];

    const { result } = renderHook(() => useTest({ words }));

    act(() => {
      result.current.onChange({ target: { value: 'casa' } } as any);
    });

    expect(result.current.value).toBe('casa');
    expect(result.current.valid).toBe(true);
  });

  it('sets valid to false when input does not contain any word from words', () => {
    const words = ['casa', 'carro'];

    const { result } = renderHook(() => useTest({ words }));

    act(() => {
      result.current.onChange({ target: { value: 'bola' } } as any);
    });

    expect(result.current.value).toBe('bola');
    expect(result.current.valid).toBe(false);
  });

  it('handles multiple words in input', () => {
    const words = ['casa', 'carro'];

    const { result } = renderHook(() => useTest({ words }));

    act(() => {
      result.current.onChange({ target: { value: 'casa e carro' } } as any);
    });

    expect(result.current.value).toBe('casa e carro');
    expect(result.current.valid).toBe(true); // 'casa' está presente
  });

  it('ignores extra spaces', () => {
    const words = ['casa'];

    const { result } = renderHook(() => useTest({ words }));

    act(() => {
      result.current.onChange({ target: { value: '  casa  ' } } as any);
    });

    expect(result.current.value).toBe('  casa  ');
    expect(result.current.valid).toBe(true);
  });
});