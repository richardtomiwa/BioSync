import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  inject,
  PLATFORM_ID,
  OnInit,
  signal,
  Inject,
} from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import intlTelInput from 'intl-tel-input';
import { HttpClient, httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { Postservice } from '../../services/post';
import { Healthdetails } from '../healthdetails/healthdetails';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  // match the fields coming from this.myform.value
}

@Component({
  imports: [ReactiveFormsModule, Healthdetails],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register implements AfterViewInit, OnInit {
    constructor(private title: Title) {

    this.title.setTitle("BioSync - Get Started")
  }
  private readonly platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);
  private post=inject(Postservice);
  progress=signal<1 | 2 | 3>(1);

  myform!: FormGroup;
  phoneerror: boolean | null = false;
  loading = signal(false);
  submitError = signal('');
  isready=signal(false);

  @ViewChild('phoneInput') phoneInput!: ElementRef<HTMLInputElement>;
  iti: any;

  ngOnInit() {
    this.loading.set(false);

    if(localStorage.getItem("user")){
      this.progress.set(2)
    }
    this.myform = new FormGroup({
      name: new FormControl('', {
        validators: [Validators.required, Validators.minLength(3)],
      }),
      email: new FormControl('', {
        validators: [Validators.required, Validators.email],
      }),
      phone: new FormControl('', Validators.required),
    });


  }

  totitlecase(value: string): string {
    return value
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  async onsubmit(event: Event) {
    event.preventDefault();
    this.myform.markAllAsTouched();
    // Recheck validity here as well as disabling the button: submit events can
    // also come from pressing Enter or being dispatched programmatically.
    if (!this.isready() || this.loading() || this.myform.invalid || this.phoneerror !== true) {
      return;
    }

    this.submitError.set('');
    this.loading.set(true);
    try {
      const lastid = 0;
      const id = Number(lastid) + 1;
      const rawname = this.myform.value.name;
      const name = this.totitlecase(rawname);
      const email = this.myform.value.email;
      const phone = this.myform.value.phone;

      this.post.saveToStorage({id,name,email,phone})
      this.progress.set(2);
      this.myform.reset();
      this.iti.setNumber("");
      this.phoneerror = false;
      this.myform.markAsUntouched();
      this.myform.markAsPristine();
      console.log(this.progress)

    } catch (error) {
      console.log('save failed', error);
      this.submitError.set('Submission was not successful. Please try again.');
    } finally {
      this.loading.set(false);
    }
  }

  ngAfterViewInit() {
        this.loading.set(false);


    // intl-tel-input accesses document and can only initialize in the browser.
    if (!isPlatformBrowser(this.platformId)) return;

    this.iti = intlTelInput(this.phoneInput.nativeElement, {
      initialCountry: 'ng',
      separateDialCode: false,
      utilsScript: 'assets/intl-tel-input/utils.js',
    });

    // Keep the form model in sync with typing and country selection.
    this.phoneInput.nativeElement.addEventListener('countrychange', () => {
      this.updateFormValue();
    });
    this.phoneInput.nativeElement.addEventListener('input', () => {
      this.updateFormValue();
    });

    // The phone widget is initialized now. Do not tie button visibility to the
    // separately downloaded utils script, which may be slow on throttled networks.
    this.isready.set(true);

    // getNumber() needs the utils script, so refresh the form value when it loads.
    this.iti.promise?.then(() => this.updateFormValue()).catch((err: unknown) => {
      console.error('Phone number utilities failed to load', err);
    });
  }

  updateFormValue() {
    if (!this.iti) return;
    const phoneControl = this.myform.get('phone');
    if (!phoneControl) return;

    this.phoneerror = this.iti.isValidNumber();

    // Keep the visible text as typed; store the international number in the form.
    // Before utils load, getNumber() returns an empty string, so retain the raw input.
    const phoneValue = this.iti.getNumber() || this.phoneInput.nativeElement.value;
    phoneControl.setValue(phoneValue, {
      emitEvent: false,
      emitModelToViewChange: false,
    });
  }
}
