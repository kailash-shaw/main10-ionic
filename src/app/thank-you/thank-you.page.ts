import { Component, OnInit } from '@angular/core';

@Component( {
  selector: 'app-thank-you',
  templateUrl: './thank-you.page.html',
  styleUrls: ['./thank-you.page.scss'],
} )
export class ThankYouPage implements OnInit {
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

  serviceCode: any='';
  constructor() { }

  ngOnInit() {
    this.serviceCode=localStorage.getItem( 'service_code' );
  }
  /* To copy any Text */
  copyText( val: string ) {
    const selBox=document.createElement( 'textarea' );
    selBox.style.position='fixed';
    selBox.style.left='0';
    selBox.style.top='0';
    selBox.style.opacity='0';
    selBox.value=val;
    document.body.appendChild( selBox );
    selBox.focus();
    selBox.select();
    document.execCommand( 'copy' );
    document.body.removeChild( selBox );
  }
}
