// video-modal.component.ts
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  OnDestroy,
  Renderer2,
  SimpleChanges,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-video-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video-modal.html',
  styleUrls: ['./video-modal.css'],
})
export class VideoModal implements OnChanges, OnDestroy {
  @Input() isOpen = false;
  @Input() videoUrl = '';
  @Input() title = '';
  @Output() closed = new EventEmitter<void>(); // Changed from 'close' to 'closed'

  // Cache the sanitized URL for performance
  safeVideoUrl: SafeResourceUrl = '';

  constructor(private sanitizer: DomSanitizer, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']) {
      this.toggleBodyScroll(this.isOpen);
    }

    if (changes['videoUrl']) {
      this.safeVideoUrl = this.getSafeUrl(this.videoUrl);
    }
  }

  ngOnDestroy(): void {
    this.toggleBodyScroll(false);
  }

  closeModal(): void {
    this.closed.emit();
    this.toggleBodyScroll(false);
  }

  handleBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.isOpen) {
      this.closeModal();
    }
  }

  private getSafeUrl(url: string): SafeResourceUrl {
    return url ? this.sanitizer.bypassSecurityTrustResourceUrl(url) : '';
  }

  private toggleBodyScroll(disable: boolean): void {
    this.renderer.setStyle(
      document.body,
      'overflow',
      disable ? 'hidden' : 'auto'
    );
  }
}
