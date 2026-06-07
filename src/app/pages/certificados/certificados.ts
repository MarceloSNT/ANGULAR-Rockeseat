import { Component, OnInit } from '@angular/core';
import { SecundaryButton } from "../../_components/secundary-button/secundary-button";
import { ItemCertificado } from "../../_components/item-certificado/item-certificado";
import { RouterLink } from '@angular/router';
import { Certificado } from '../certificado/certificado';
import { CertificadoService } from '../../_services/certificado.service';
import { CertificadoInterface } from '../../interfaces/certificado';

@Component({
  selector: 'app-certificados',
  imports: [ItemCertificado, SecundaryButton, RouterLink],
  templateUrl: './certificados.html',
  styleUrl: './certificados.css',
})
export class Certificados  implements OnInit{
  certificados: CertificadoInterface[] = [];

  constructor(private certificadoService: CertificadoService){}

  ngOnInit(): void {
    this.certificados = this.certificadoService.certificados;
  }


}
