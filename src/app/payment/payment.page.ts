import { Component, OnInit } from '@angular/core';
import { InvoiceComponent } from '../components/invoice/invoice.component';
import {
  ModalController, ActionSheetController,
  Platform,
  ToastController,
  LoadingController,
  AlertController,
} from '@ionic/angular';
import { ApiService } from '../services/api.service';
import { Router, ActivatedRoute } from '@angular/router';
declare let RazorpayCheckout: any;

@Component( {
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
} )
export class PaymentPage implements OnInit {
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
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  public order={
    production: false,
    orderData: {
      address: {
        title: 'Home',
        name: 'Maida',
        flatNumber: 115,
        street: 'Brighton Road',
        locality: 'Brighton'
      },
      grandTotal: 87,
      products: [
        {
          images: ['apple.jpg'],
          name: 'Apple',
          offer: 10,
          salePrice: 2.7,
          regularPrice: 3,
          units: 10
        },
        {
          images: ['biryani.jpg'],
          name: 'Biryani',
          offer: 20,
          salePrice: 12,
          regularPrice: 15,
          units: 5
        }
      ],
      status: 'Delivered',
      delivery_status: 'Unassigned',
      createdAt: 'Nov 3, 2020 3:49 PM'
    }
  };

  razor_key: any='rzp_test_3pGo55JjOeL5aI';
  paymentAmount=200*100;
  currency='INR';
  payment_id: any;
  payment_status: any;
  userInfo: any;

  constructor( private modalCtrl: ModalController, private api: ApiService, private route: Router, ) { }

  ngOnInit() {
    this.userInfo=JSON.parse( localStorage.getItem( 'userInfo' ) );
  }

  async openInvoice( order ) {
    const invoiceModal=await this.createModal( InvoiceComponent, { order } );
    await invoiceModal.present();
  }

  async createModal( component, componentProps?, cssClass?): Promise<HTMLIonModalElement> {
    const modal=await this.modalCtrl.create( {
      component,
      cssClass,
      componentProps,
      backdropDismiss: true
    } );
    return modal;
  }




  async payWithRazor() {
    await this.api.razarPay( RazorpayCheckout, this.paymentAmount ).then(
      async ( res: any ) => {
        console.log( 'dfdfdf', res );
        if ( res.status ) {
          await this.updateAgentPayment( res.paymentId, 'success' );
        } else {
          alert( res.message );
        }
      },
      err => {
        console.log( 'err', err );

      }

    ).catch( err => {

      console.log( 'err', err );
      if ( err.status===401 ) {
        alert( err.error.message );
        localStorage.clear();
        this.route.navigate( ['/login'] );
      } else {
        alert( err );
        //this.presentToast( 'Error while reading file.' );
      }

    } );

  }


  async updateAgentPayment( paymentId, paymentStatus ) {
    const data={
      payment_id: paymentId,
      payment_amount: this.paymentAmount/100,
      payment_status: paymentStatus
    };

    await this.api.authApiPostData( 'update-agent-payment', data, true ).then(
      async ( res: any ) => {

        if ( res.success ) {
          alert( 'Payment successfully. Please download your invoice.' );
          localStorage.setItem( 'userInfo', JSON.stringify( res.data.user ) );
          this.userInfo=JSON.parse( localStorage.getItem( 'userInfo' ) );
          setTimeout( () => {

            this.openInvoice( this.userInfo );
          }, 2000 );
          // this.route.navigate( ['/thank-you-second'] );
          return;
        } else {
          alert( JSON.stringify( res.message ) );

          this.loginErr.errStatus=true;
          this.loginErr.msg=res.msg;

          return;
        }
      },
      err => {
        console.log( 'err', err );
        if ( err.status===401 ) {
          alert( 'auth error:=>'+JSON.stringify( err ) );
          this.route.navigate( ['/login'] );
        } else {
          alert( 'ngOnInit:=>'+JSON.stringify( err ) );
        }
      }

    ).catch( err => {

      console.log( 'err', err );
      if ( err.status===401 ) {
        alert( err.error.message );
        localStorage.clear();
        this.route.navigate( ['/login'] );
      } else {
        alert( err );
        // this.presentToast( 'Error while reading file.' );
      }

    } );
  }
}
