import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopBar } from '../../shared/components/top-bar/top-bar';
import { SiteFooter } from '../../shared/components/site-footer/site-footer';
import { BottomBar } from '../../shared/components/bottom-bar/bottom-bar';
import { JoinSheet } from '../../shared/components/join-sheet/join-sheet';

/** Layout صفحات الـ QR: شريط علوي بسيط + الصفحة + الفوتر + أزرار التواصل */
@Component({
  imports: [TopBar, RouterOutlet, SiteFooter, BottomBar, JoinSheet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
