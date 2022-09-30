import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './../services/api.service';



@Component( {
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
} )
export class ProfilePage implements OnInit {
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

  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  showForm=false;
  userInfo: any=[];

  url: any='view-agent-profile';



  constructor(
    private activatedRoute: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) { }

  async ngOnInit() {
    this.mobile=this.activatedRoute.snapshot.paramMap.get( 'mobile' );

    console.log( 'this.mobile', this.mobile );
    await this.getAgentInfo();
  }
  async getAgentInfo() {
    await this.api.postApiData( `${this.url}/${this.mobile}`, true ).then( async ( res: any ) => {
      if ( res.success ) {
        this.showForm=true;
        this.userInfo=await res.data.user;
      } else {
        this.showForm=false;
        alert( res.data.phone[0] );
        this.userInfo=[];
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
            alert( err.error.data.phone[0] );
          }
        }

      } );
  }
}
