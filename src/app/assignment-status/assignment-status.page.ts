import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './../services/api.service';


@Component( {
  selector: 'app-assignment-status',
  templateUrl: './assignment-status.page.html',
  styleUrls: ['./assignment-status.page.scss'],
} )
export class AssignmentStatusPage implements OnInit {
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

  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  showForm=false;
  serviceInfo: any=[];

  url: any='view-service-status';



  constructor(
    private activatedRoute: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) { }

  async ngOnInit() {
    this.serviceCode=this.activatedRoute.snapshot.paramMap.get( 'code' );

    console.log( 'this.mobile', this.serviceCode );
    await this.getAgentInfo();
  }
  async getAgentInfo() {
    await this.api.postApiData( `${this.url}/${this.serviceCode}`, true ).then( async ( res: any ) => {
      if ( res.success ) {
        this.showForm=true;
        this.serviceInfo=await res.data.service;
      } else {
        this.showForm=false;
        alert( res.data.phone[0] );
        this.serviceInfo=[];
      }


    },
      err => {
        this.showForm=false;
        console.log( 'err', err );
        if ( err.status===401 ) {
          alert( err.error.message );
          this.router.navigate( ['/login'] );
        } else {
          console.log( err.error );
          // alert( 'ngOnInit:=>'+JSON.stringify( err ) );
          if ( err.error.data ) {
            alert( err.error.data.service_code[0] );
          }
        }

      } );
  }

}
