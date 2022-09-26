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
    if ( !localStorage.getItem( 'service' ) ) {
      return 0;
    }
    this.route.navigate( ['/login'] );
  }

}
