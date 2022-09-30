import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

declare let $: any;
declare let jQuery: any;
@Component( {
  selector: 'app-category',
  templateUrl: './category.page.html',
  styleUrls: ['./category.page.scss'],
} )
export class CategoryPage implements OnInit {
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

  constructor(
    private route: Router,
  ) { }

  ngOnInit() {
    $( document ).ready( function () {
      $( '.select-category' ).focus( function () {
        $( '.next' ).css( 'background', '#F0226D' ).fadeOut( 200 );
      } );
    } );

    jQuery( document ).ready( function () {
      jQuery( '.item' ).click( function ( event ) {
        //remove all pre-existing active classes
        jQuery( '.active' ).removeClass( 'active' );

        //add the active class to the link we clicked
        jQuery( this ).addClass( 'active' );
        event.preventDefault();
      } );
    } );

  }

  setService( service ) {
    localStorage.setItem( 'service', service );
  }

  nextPage() {
    if ( localStorage.getItem( 'service' ) ) {
      this.route.navigate( ['/user-registration'] );
    }
  }

}
