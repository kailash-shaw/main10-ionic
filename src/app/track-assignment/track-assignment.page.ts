import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component( {
  selector: 'app-track-assignment',
  templateUrl: './track-assignment.page.html',
  styleUrls: ['./track-assignment.page.scss'],
} )
export class TrackAssignmentPage implements OnInit {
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
  serviceCode: any;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
  ) { }
  ngOnInit() {
  }


  async updateOpt( e ) {

    this.serviceCode=e.target.value;

    console.log( this.serviceCode );
  }


  async onSubmit() {
    console.log( 'submit value', this.serviceCode, );

    if ( !this.serviceCode ) {
      alert( 'Please enter the assignment code.' );
      return;
    }
    return this.router.navigate( [`/assignment-status/${this.serviceCode}`] );

  }
}
