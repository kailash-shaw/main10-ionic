import {
  Component,
  OnInit,
  Renderer2,
  ChangeDetectorRef
} from '@angular/core';
import {
  ActionSheetController,
  Platform,
  ToastController,
  LoadingController,
  AlertController,
  ModalController
} from '@ionic/angular';

import {
  HttpClient
} from '@angular/common/http';
import { ImageViewerComponent } from '../shared/components/image-viewer/image-viewer.component';
import { Router, ActivatedRoute } from '@angular/router';
import {
  Camera,
  CameraOptions,
  PictureSourceType
} from '@ionic-native/camera/ngx';
import { NativeStorage } from '@ionic-native/native-storage/ngx';
import { Crop } from '@ionic-native/crop/ngx';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

import { File, FileEntry } from '@ionic-native/file/ngx';
import { WebView } from '@ionic-native/ionic-webview/ngx';
// import { Storage } from '@ionic/storage';
import { FilePath } from '@ionic-native/file-path/ngx';

import { finalize } from 'rxjs/operators';

const STORAGE_KEY='kailash_shaw';

import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';


declare let RazorpayCheckout: any;

@Component( {
  selector: 'app-agent-register',
  templateUrl: './agent-register.page.html',
  styleUrls: ['./agent-register.page.scss'],
} )
export class AgentRegisterPage implements OnInit {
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

  slideOpts={
    initialSlide: 0,
    speed: 400
  };

  validateSubmitBtn=true;

  url: any='register';
  // url: any='http://localhost:9041/v1/api/user/file-testing';

  task_detail_url: any='task_details.php?task_id=';


  task_id: any;
  job_type: any;

  images=[];



  typeId: any;
  pageTitle: any;
  jobDetail: any;

  quest: any;
  fullData: any;

  postData=[];
  postImage=[];
  catIndex: any;


  arrLen: any;
  incrLen: any;
  incrImg: any=0;
  arrImg: any;

  userInfo: any;

  sync: any;

  // currency: any='INR';
  razor_key: any='rzp_test_3pGo55JjOeL5aI';
  paymentAmount=200*100;
  currency='INR';
  payment_id: any;
  payment_status: any;

  constructor(
    private helperService: HelperService,
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private router: ActivatedRoute,
    private route: Router,
    // private data: MasterDataService,

    public alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    public modalController: ModalController,

    private api: ApiService,
    private renderer: Renderer2,

    private camera: Camera,
    private crop: Crop,

    private file: File,
    private http: HttpClient,
    private webview: WebView,
    private actionSheetController: ActionSheetController,
    private toastController: ToastController,
    private plt: Platform,
    private loadingController: LoadingController,
    private ref: ChangeDetectorRef,
    private filePath: FilePath,
    private storage: NativeStorage,
  ) { }
  validationsForm: FormGroup;
  validationMessages=this.helperService.validationMessage();

  async ngOnInit() {
    await this.load();
  }

  async load() {

    this.userInfo=( localStorage.getItem( 'userInfo' ) )? JSON.parse( localStorage.getItem( 'userInfo' ) ):[];

    this.fullData=[];
    this.fullData=[{
      first_name: ( this.userInfo.first_name )? this.userInfo.first_name:'',
      last_name: ( this.userInfo.last_name )? this.userInfo.last_name:'',
      phone: ( this.userInfo.phone )? this.userInfo.phone:'',
      zip: ( this.userInfo.zip )? this.userInfo.zip:'',
      address: ( this.userInfo.address )? this.userInfo.address:'',
      service: ( this.userInfo.service )? this.userInfo.service:'',
      experience: ( this.userInfo.address )? this.userInfo.experience:'',
      image_path: ( this.userInfo.profile )? this.userInfo.profile:'../../assets/Images/sample-profile.png',
    }];





    this.validationsForm=this.formBuilder.group( {
      first_name: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      last_name: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      email: new FormControl(
        '',
        Validators.compose( [
          Validators.required,
          Validators.pattern( '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$' )
        ] )
      ),
      service: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      experience: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      address: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),
      phone: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 10 ),
          Validators.maxLength( 10 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      ),
      zip: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 6 ),
          Validators.maxLength( 6 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      )
    } );
    this.checkEmptyValue();

  }

  async getJobDetail() {
    await this.api.authApiPostFile( this.url, true ).then( async ( res: any ) => {
      this.jobDetail=await res.detail;

    },
      err => {
        console.log( 'err', err );
        if ( err.status===401 ) {
          alert( err.error.message );
          localStorage.clear();
          this.route.navigate( ['/login'] );
        } else {
          alert( 'ngOnInit:=>'+JSON.stringify( err ) );
        }
      }
    );
  }

  pathForImage( img ) {
    if ( img===null ) {
      return '';
    } else {
      const converted=this.webview.convertFileSrc( img );
      return converted;
    }
  }

  async presentToast( text ) {
    const toast=await this.toastController.create( {
      message: text,
      position: 'bottom',
      duration: 3000
    } );
    toast.present();
  }

  /***:- select images -:****/
  async selectImage() {
    const actionSheet=await this.actionSheetController.create( {
      header: 'Select Image source',
      buttons: [
        {
          text: 'Load from Library',
          handler: () => {
            this.takePicture( this.camera.PictureSourceType.PHOTOLIBRARY );
          }
        },
        {
          text: 'Use Camera',
          handler: () => {

            this.takePicture( this.camera.PictureSourceType.CAMERA );

          }
        },
        {
          text: 'Cancel',
          role: 'cancel'
        }
      ]
    } );
    await actionSheet.present();
  }

  takePicture( sourceType: PictureSourceType ) {
    // sourceType : this.camera.PictureSourceType.CAMERA,
    const options: CameraOptions={
      quality: 10,
      sourceType,
      saveToPhotoAlbum: false,
      correctOrientation: true
    };

    this.camera.getPicture( options ).then( imagePath => {

      this.crop.crop( imagePath, { quality: 100, targetWidth: -1, targetHeight: -1 } ).then( async ( newImage ) => {

        imagePath=await newImage;
        if ( this.plt.is( 'android' )&&sourceType===this.camera.PictureSourceType.PHOTOLIBRARY ) {
          this.filePath.resolveNativePath( imagePath ).then( filePath => {
            const correctPath=filePath.substr( 0, filePath.lastIndexOf( '/' )+1 );
            const currentName=imagePath.substring(
              imagePath.lastIndexOf( '/' )+1,
              imagePath.lastIndexOf( '?' )
            );
            const d=+new Date();
            const newFileName=d+'.jpg';
            this.copyFileToLocalDir(
              correctPath,
              currentName,
              newFileName
            );
          } );
        } else {
          imagePath=imagePath.split( '?' )[0];
          const copyPath=imagePath;
          const splitPath=copyPath.split( '/' );

          const imageName=splitPath[splitPath.length-1];
          const filePath=imagePath.split( imageName )[0];
          const filePathName=imagePath.split( imageName )[1];

          const correctPath=filePath;
          const currentName=imageName;

          const d=+new Date();
          const newFileName=d+'.jpg';
          this.copyFileToLocalDir( correctPath, currentName, newFileName );
        }

        this.checkEmptyValue();
      },
        error => console.error( 'Error cropping image', error )
      );

    } );
  }


  cropImage( fileUrl ) {
    this.crop.crop( fileUrl, { quality: 50 } )
      .then(
        newPath => {
          // this.showCroppedImage( newPath.split( '?' )[0] )
        },
        error => {
          alert( 'Error cropping image'+error );
        }
      );
  }



  copyFileToLocalDir( namePath, currentName, newFileName ) {
    this.file
      .copyFile( namePath, currentName, this.file.dataDirectory, newFileName )
      .then(
        success => {
          this.updateStoredImages( newFileName );
        },
        err => {
          alert( 'Error while storing file.'+JSON.stringify( err ) );
          this.presentToast( 'Error while storing file.' );
        }
      );
  }


  async updateStoredImages( name ) {
    try {
      const filePath=this.file.dataDirectory+name;
      const resPath=this.pathForImage( filePath );
      const user_info=this.fullData[0];
      const newEntry={
        name,
        image_path: resPath,
        first_name: user_info.first_name,
        last_name: user_info.last_name,
        address: user_info.address,
        zip: user_info.zip,
        phone: user_info.phone,
        service: user_info.service,
        experience: user_info.experience,
        filePath
      };

      this.fullData=[];
      this.fullData.push( newEntry );
      this.checkEmptyValue();
      this.validateSubmitBtn=true;
      this.ref.detectChanges(); // trigger change detection cycle
      //} );
    } catch ( err ) {
      alert( err.error.message );

    }

  }
  /*
    async startUpload1() {
      this.incrLen=0;
      this.arrLen=this.postImage.length;

      this.fullData.map( async ( imgEntry ) => {

        const imgData=new FormData();

        // imgData.append( 'file', imgBlob,imgEntry.name );
        imgData.append( 'file', 'file.name' );
        imgData.append( 'name', imgEntry.user_name );
        imgData.append( 'phone', imgEntry.phone );

        imgData.append( 'address', imgEntry.address );
        imgData.append( 'zip', imgEntry.zip );
        imgData.append( 'experience', imgEntry.experience );
        imgData.append( 'service', imgEntry.service );


        const loading=await this.loadingController.create();
        await loading.present();
        await this.http.post( this.url, imgData ).pipe( finalize( () => {

          this.loginErr={
            errStatus: true,
            msg: 'You have update your profile successfully.'
          };
          loading.dismiss();
        } )
        ).subscribe( async ( res: any ) => {

          alert( `res=>${res}` );
          alert( `res.status=>${res.status}` );
          if ( res ) {
            alert( res );
            loading.dismiss();
          } else {
            this.presentToast( 'File upload failed.' );
            loading.dismiss();
          }
        } );
      } );


    }
  */
  /***:- post api data -:***/
  async startUpload() {

    this.incrLen=0;
    this.arrLen=this.fullData.length;
    // await this.uploadImageData();
    const loading=await this.loadingCtrl.create();
    await loading.present();

    return new Promise( async ( resolve, reject ) => {

      await this.uploadImageData();
      await loading.dismiss();
      return resolve( true );

    } );
  }



  async uploadImageData() {
    if ( this.incrLen<this.arrLen ) {

      const imgEntry=this.fullData[this.incrImg];

      if ( imgEntry.filePath ) {
        await this.file.resolveLocalFilesystemUrl( imgEntry.filePath ).then( async entry => {
          await ( entry as FileEntry ).file( async file => {
            const reader=new FileReader();
            const imgData=new FormData();
            reader.onloadend=async () => {
              const imgBlob=new Blob( [reader.result], {
                type: file.type
              } );

              if ( imgEntry.first_name==='' ) {
                alert( 'Please fill first name.' );
                return false;
              } else if ( imgEntry.first_name.length<=2 ) {
                alert( 'Please fill first name more than 3 characters.' );
                return false;
              }
              if ( imgEntry.last_name==='' ) {
                alert( 'Please fill falst name.' );
                return false;
              } else if ( imgEntry.last_name.length<=2 ) {
                alert( 'Please fill last name more than 3 characters.' );
                return false;
              }


              if ( imgEntry.address==='' ) {
                alert( 'Please fill the address' );
                return false;
              }

              if ( imgEntry.service==='' ) {
                alert( 'Please select the services.' );
                return false;
              }
              if ( imgEntry.zip==='' ) {
                alert( 'Please fill the zip code.' );
                return false;
              }
              if ( imgEntry.phone==='' ) {
                alert( 'Please fill the phone number.' );
                return false;
              }
              if ( imgEntry.experience==='' ) {
                alert( 'Please fill the experience.' );
                return false;
              }

              imgData.append( 'file', imgBlob, file.name );
              imgData.append( 'first_name', imgEntry.first_name );
              imgData.append( 'last_name', imgEntry.last_name );
              imgData.append( 'address', imgEntry.address );
              imgData.append( 'zip', imgEntry.address );
              imgData.append( 'phone', imgEntry.phone );
              imgData.append( 'service', imgEntry.service );
              imgData.append( 'experience', imgEntry.experience );

            };

            reader.readAsArrayBuffer( file );
            const loading=await this.loadingController.create();
            await loading.present();

            await this.api.authApiPostFile( this.url, imgData, true ).then(
              async ( res: any ) => {
                loading.dismiss();
                if ( res.success ) {
                  this.incrLen++;
                  if ( this.incrLen===this.arrLen ) {
                    const user=await res.data.user;
                    localStorage.setItem( 'userInfo', JSON.stringify( user ) );
                    localStorage.setItem( 'token', res.data.token );
                    this.userInfo=JSON.parse( localStorage.getItem( 'userInfo' ) );



                    this.setData( user );
                    alert( 'You have created your profile successfully. Now you need to pay the registration charge.' );

                    setTimeout( async () => {
                      await this.load();
                    }, 3000 );

                    this.route.navigate( ['/payment'] );
                    // this.route.navigate( ['/thank-you-second'] );
                    // await this.payWithRazor();
                    return;
                  } else {
                    await this.uploadImageData();
                  }


                } else {
                  alert( JSON.stringify( res ) );
                  this.presentToast( 'File upload failed.' );
                  this.loginErr.errStatus=true;
                  this.loginErr.msg=res.message;

                  setTimeout( () => {
                    this.loginErr.errStatus=false;
                  }, 10000 );

                  // loading.dismiss();
                }
              },
              err => {
                console.log( 'err', err );
                if ( err.status===401 ) {
                  alert( err.error.message );
                  localStorage.clear();
                  this.route.navigate( ['/login'] );
                } else {
                  loading.dismiss();

                  if ( err.error.data ) {
                    if ( err.error.data.phone ) {
                      alert( err.error.data.phone[0] );
                    }
                    if ( err.error.data.first_name ) {
                      alert( err.error.data.first_name[0] );
                    }
                    if ( err.error.data.last_name ) {
                      alert( err.error.data.last_name[0] );
                    }
                    if ( err.error.data.zip ) {
                      alert( err.error.data.zip[0] );
                    }
                    if ( err.error.data.address ) {
                      alert( err.error.data.address[0] );
                    }
                    if ( err.error.data.file ) {
                      alert( err.error.data.file[0] );
                    }
                  } else {
                    alert( 'onSubmit:=>'+JSON.stringify( err ) );
                  }
                }
              }
            ).catch( err => {

              {
                console.log( 'err', err );
                if ( err.status===401 ) {
                  alert( err.error.message );
                  localStorage.clear();
                  this.route.navigate( ['/login'] );
                } else {
                  alert( 'onSubmit:=>'+JSON.stringify( err ) );
                  loading.dismiss();
                }
              }

            } );

          } );
        } ).catch( err => {
          this.presentToast( 'Error while reading file.' );
        } );

      } else {
        if ( imgEntry.first_name==='' ) {
          alert( 'Please fill the first name.' );
          return false;
        } else if ( imgEntry.first_name.length<=2 ) {
          alert( 'Please fill the first name more than 3 characters.' );
          return false;
        }
        if ( imgEntry.last_name==='' ) {
          alert( 'Please fill the last name.' );
          return false;
        } else if ( imgEntry.last_name.length<=2 ) {
          alert( 'Please fill the last name more than 3 characters.' );
          return false;
        }

        if ( imgEntry.zip==='' ) {
          alert( 'Please fill the zip code.' );
          return false;
        }
        if ( imgEntry.address==='' ) {
          alert( 'Please fill the address.' );
          return false;
        }

        if ( imgEntry.phone==='' ) {
          alert( 'Please fill the phone number.' );
          return false;
        }
        if ( imgEntry.experience==='' ) {
          alert( 'Please fill the experience.' );
          return false;
        }
        if ( imgEntry.service==='' ) {
          alert( 'Please select the services.' );
          return false;
        }

        const imgData=new FormData();
        imgData.append( 'first_name', imgEntry.first_name );
        imgData.append( 'last_name', imgEntry.last_name );
        imgData.append( 'address', imgEntry.address );
        imgData.append( 'zip', imgEntry.address );
        imgData.append( 'phone', imgEntry.phone );
        imgData.append( 'service', imgEntry.service );
        imgData.append( 'experience', imgEntry.experience );

        const loading=await this.loadingController.create();
        await loading.present();

        await this.api.authApiPostFile( this.url, imgData, true ).then(
          async ( res: any ) => {
            loading.dismiss();
            if ( res.success ) {
              this.incrLen++;

              if ( this.incrLen===this.arrLen ) {
                const user=await res.data.user;
                localStorage.setItem( 'userInfo', JSON.stringify( user ) );
                localStorage.setItem( 'token', res.data.token );
                this.userInfo=JSON.parse( localStorage.getItem( 'userInfo' ) );
                alert( 'You have created your profile successfully. Now you need to pay the registration charge.' );
                this.route.navigate( ['/payment'] );
                // this.route.navigate( ['/thank-you-second'] );
                // await this.payWithRazor();
                return;
              } else {
                await this.uploadImageData();
              }
            } else {
              alert( JSON.stringify( res.message ) );
              this.presentToast( 'File upload failed.' );
              loading.dismiss();
              this.loginErr.errStatus=true;
              this.loginErr.msg=res.msg;

              setTimeout( () => {
                this.loginErr.errStatus=false;
              }, 10000 );
              return;
            }
          },
          err => {
            console.log( 'err', err );
            if ( err.status===401 ) {
              alert( err.error.message );
              localStorage.clear();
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
            this.presentToast( 'Error while reading file.' );
          }

        } );

      }

    } else {
      if ( this.incrLen===this.arrLen ) {
        this.loginErr={
          errStatus: true,
          msg: 'You have update your profile successfully.'
        };
        return;
      }
    }
  }

  /****:- delete uploaded image -:****/
  async deleteImage( index, imgEntry ) {

    const prompt=await this.alertCtrl.create( {
      header: 'Are you sure want to delete ?',
      // message: this.address,
      buttons: [
        {
          text: 'No',
          role: 'cancel',
          cssClass: 'secondary',
          handler: data => { }
        },
        {
          text: 'Yes',
          handler: async data => {
            await this.deleteFileFromLocalStorage( imgEntry );
            this.fullData.splice( index, 1 );
            this.checkEmptyValue();
          }
        }
      ],
      backdropDismiss: false
    } );
    await prompt.present();
  }


  deleteFileFromLocalStorage( imgEntry: any ) {
    this.storage.getItem( STORAGE_KEY ).then( images => {
      const arr=JSON.parse( images );
      const filtered=arr.filter( name => name!==imgEntry.name );
      this.storage.setItem( STORAGE_KEY, JSON.stringify( filtered ) );

      const correctPath=imgEntry.filePath.substr( 0, imgEntry.filePath.lastIndexOf( '/' )+1 );

      this.file.removeFile( correctPath, imgEntry.name ).then( res => {
        this.ref.detectChanges(); // trigger change detection cycle
        // this.presentToast( 'File removed.' );
      }, err => alert( 'local file delete error :'+JSON.stringify( err ) ) );
    }, err => alert( 'storage file error: '+JSON.stringify( err ) ) );
  }

  async picZoom( src: string, note: string ) {
    // this.helperService.alert(this.domSanitizer.bypassSecurityTrustUrl(src));
    const modal=await this.modalController.create( {
      component: ImageViewerComponent,
      componentProps: {
        imgSource: src,
        imgTitle: note,
        imgDescription: src
      },
      cssClass: 'modal-fullscreen',
      keyboardClose: true,
      showBackdrop: true
    } );

    return await modal.present();
  }

  /***:- update array -:***/
  async updateOpt( e, index, type ) {

    console.log( 'services', e.target.value );




    this.fullData=await this.fullData.map( ( val, i ) => {

      if ( i===index ) {
        /***:- angular event value -:***/
        let value=e.target.value;
        if ( type=='service' ) {
          /***:- ionic event value -:***/
          value=e.detail.value;
          value=( value ).toString();

        }
        val[type]=value;

      }
      return val;
    } );
    this.checkEmptyValue();
    console.log( this.fullData );
  }


  checkEmptyValue() {
    let count=0;
    this.fullData.map( ( e, i ) => {
      console.log( 'xxxx', e );

      if ( e.first_name&&e.last_name&&e.address&&e.phone&&e.service&&e.experience&&e.filePath ) {
        count++;
      }
    } );

    if ( count>0 ) {
      this.validateSubmitBtn=true;
    } else {
      this.validateSubmitBtn=false;
    }
  }

  setData( data ) {
    localStorage.setItem( 'userInfo', JSON.stringify( data ) );

  }



  /*
    async payWithRazor() {
      await this.api.razarPay( RazorpayCheckout, this.razor_key, this.paymentAmount ).then(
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
          this.presentToast( 'Error while reading file.' );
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
            alert( 'Your account has been created successfully.' );
            this.route.navigate( ['/thank-you-second'] );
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
          this.presentToast( 'Error while reading file.' );
        }

      } );
    }


    async onSubmit( values ) {
      if ( this.fullData.length>0 ) {
        console.log( 'valuesvalues', values );

      } else {
        alert( 'Please select at least one problem image.' );
        return 0;
      }
    }*/
}
