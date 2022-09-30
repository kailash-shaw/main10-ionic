import { Injectable } from '@angular/core';
import { ToastController, AlertController } from '@ionic/angular';

@Injectable( {
  providedIn: 'root'
} )
export class HelperService {
  constructor(
    private toastCtrl: ToastController,
    public alertCtrl: AlertController
  ) { }

  /***:- print validation message -:****/
  validationMessage() {
    return {
      /***:- add inspection validation-:***/
      experience: [
        { type: 'required', message: 'Please select service you provide.' }
      ],
      service: [
        { type: 'required', message: 'Please enter the work experience.' }
      ],
      first_name: [
        { type: 'required', message: 'Please enter the first name.' }
      ],
      last_name: [
        { type: 'required', message: 'Please enter the last name.' }
      ],
      email: [
        { type: 'required', message: 'Please enter the last name.' }
        ,
        {
          type: 'pattern',
          message: 'Please enter the valid email id.'
        }
      ],
      landmark: [
        { type: 'required', message: 'Please enter the landmark.' }
      ],
      address: [
        { type: 'required', message: 'Please enter the address.' }
      ],
      details: [
        { type: 'required', message: 'Please enter the details.' }
      ],

      phone: [
        { type: 'required', message: 'The Phone number is required.' },
        {
          type: 'minlength',
          message: 'The phone number should be minimum 10 digit long.'
        },
        {
          type: 'maxlength',
          message: 'The phone number should be at least 10 digit long.'
        },
        {
          type: 'pattern',
          message: 'Please enter only number value.'
        }
      ],
      zip: [
        { type: 'required', message: 'The pin code is required.' },
        {
          type: 'minlength',
          message: 'The pin code should be minimum 6 digit long.'
        },
        {
          type: 'maxlength',
          message: 'The pin code should be at least 6 digit long.'
        },
        {
          type: 'pattern',
          message: 'Please enter only number value.'
        }
      ],
      password: [
        { type: 'required', message: 'The password is required.' },
        {
          type: 'minlength',
          message: 'The password should be minimum 4 digit long.'
        },
        {
          type: 'maxlength',
          message: 'The password should be at least 4 digit long.'
        },
        {
          type: 'pattern',
          message: 'Please enter only number value.'
        }
      ],
      cpassword: [
        { type: 'required', message: 'The confirm password  is required.' },
        {
          type: 'minlength',
          message: 'The confirm password  should be minimum 4 digit long.'
        },
        {
          type: 'maxlength',
          message: 'The confirm password should be at least 4 digit long.'
        },
        {
          type: 'pattern',
          message: 'Please enter only number value.'
        },
        {
          type: 'mustMatch',
          message: 'The confirm password not match.'
        }
      ],
      buildingAddress: [
        { type: 'required', message: 'Building address is required.' }
      ],
      assignedFor: [{ type: 'required', message: 'Assign for is required.' }],
      selectDate: [{ type: 'required', message: 'Date is required.' }],
      selectTime: [{ type: 'required', message: 'Time is required.' }],

      /***:-login validation-:***/
      username: [
        { type: 'required', message: 'User name is required.' },
        { type: 'pattern', message: 'Please enter a valid user name.' }
      ]
    };
  }

  /***:- Print Full date time -:****/


  /***:- Show the error message -:****/
  async showErrorToast( data: any, colors='danger' ) {
    const toast=await this.toastCtrl.create( {
      message: data,
      duration: 4000,
      position: 'top',
      color: colors
    } );

    toast.present();
  }
  /***:- Show the error message -:****/
  async removeHtmlTag( result: any ) {
    const resultEdited=result
      .replace( /&amp;/g, '&' )
      .replace( /&lt;/g, '<' )
      .replace( /&gt;/g, '>' )
      .replace( /&quot;/g, '\'' )
      .replace( /&nbsp;/g, '\'' )
      .replace( /<p>/g, '' )
      .replace( /<&sol;p>/g, '' );

    return resultEdited;
  }

  /***:- Set alert massage -:***/
  async alert( msg: any ) {
    const alert=await this.alertCtrl.create( {
      // header: 'Validation select',
      header: msg,
      buttons: [
        {
          text: 'Ok',
          handler: async data => {
          }
        }
      ],
      backdropDismiss: false
    } );
    alert.present();
  }
}
