import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { highlightCode } from './code-highlight';

@Component({
  selector: 'app-code-block',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton],
  // Stays dark in both themes: styles.css gives this host the dark tokens and color-scheme
  template: `
    <div class="cb">
      <div class="cb-head">
        <span class="cb-lang">{{ lang() || 'code' }}</span>
        <button
          matButton
          type="button"
          data-tone="neutral"
          class="cb-copy btn-xs"
          (click)="copy()"
          aria-label="Copy code"
        >
          <i matButtonIcon [class]="copied() ? 'ti ti-check' : 'ti ti-copy'"></i>
          {{ copied() ? 'Copied' : 'Copy' }}
        </button>
      </div>
      <!-- Plain text first; replaced with highlighted markup once highlight.js loads -->
      <pre class="cb-pre"><code #codeEl class="hljs">{{ code() }}</code></pre>
    </div>
  `,
  styleUrl: './code-block.css',
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly lang = input<string>();

  protected readonly copied = signal(false);
  private readonly codeEl = viewChild.required<ElementRef<HTMLElement>>('codeEl');

  constructor() {
    effect(() => {
      const code = this.code();
      const el = this.codeEl().nativeElement;
      highlightCode(code, this.lang())
        .then((html) => {
          // highlight.js escapes the source, so this markup is safe to inject
          if (code === this.code()) el.innerHTML = html;
        })
        .catch(() => {
          /* keep the plain-text fallback */
        });
    });
  }

  protected copy() {
    // Clipboard is missing on insecure origins and rejects without permission or focus
    navigator.clipboard
      ?.writeText(this.code())
      .then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2000);
      })
      .catch(() => undefined);
  }
}
