import { Component, OnInit } from '@angular/core';

@Component( {
  selector: 'app-provider-registration',
  templateUrl: './provider-registration.page.html',
  styleUrls: ['./provider-registration.page.scss'],
} )
export class ProviderRegistrationPage implements OnInit {
  public appPages=[
    { title: 'About us', url: '/cms/about-us/About us', icon: 'assets/Images/about-icon.png' },
    { title: 'contact us', url: '/cms/contact-us/Contact Us', icon: 'assets/Images/about-icon.png' },
    { title: 'Terms & Conditions', url: '/cms/terms-n-conditions/Terms & Conditions', icon: 'assets/Images/about-icon.png' },
    { title: 'Privacy Policy', url: '/cms/privacy-policy/Privacy Policy', icon: 'assets/Images/about-icon.png' },
    {
      title: 'Refund & Cancellation Policy', url: '/cms/refund-cancellation-policy/Refund & Cancellation Policy',
      icon: 'assets/Images/about-icon.png'
    },
    {
      title: 'Shipping & Delivery Policy', url: '/cms/shipping-delivery-policy/Shipping & Delivery Policy',
      icon: 'assets/Images/about-icon.png'
    },
  ];

  constructor() { }

  ngOnInit() {
  }

}
