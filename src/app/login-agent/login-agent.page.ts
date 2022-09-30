import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component( {
  selector: 'app-login-agent',
  templateUrl: './login-agent.page.html',
  styleUrls: ['./login-agent.page.scss'],
} )
export class LoginAgentPage implements OnInit {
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
  mobile: any;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
  ) { }

  ngOnInit() {
    //
  }

  /***:- update array -:***/
  async updateOpt( e ) {

    this.mobile=e.target.value;

    console.log( this.mobile );
  }

  async onSubmit() {
    console.log( 'submit value', this.mobile, );

    if ( !this.mobile ) {
      alert( 'Please enter the mobile number.' );
      return;
    }
    return this.router.navigate( [`/profile/${this.mobile}`] );

  }
}
