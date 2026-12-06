import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.scss'
})
export class UserDashboardComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  readonly activeTab = signal<'orders' | 'wishlist' | 'messages' | 'settings'>('orders');

  ngOnInit(): void {
    const tab = this.route.snapshot.queryParamMap.get('tab');
    if (tab === 'wishlist' || tab === 'messages' || tab === 'settings') {
      this.activeTab.set(tab);
    }
  }
}
