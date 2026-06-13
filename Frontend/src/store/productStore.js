import { makeAutoObservable } from "mobx";

export default class productStore {
  constructor() {
    this._types = [
        { id: 1, name: "Freshwater Fish" },
        { id: 2, name: "Saltwater Fish" },
        { id: 3, name: "Aquatic Plants" },
        { id: 4, name: "Aquarium Supplies" }
    ];
    this._brands = [
        { id: 1, name: "Brand A" },
        { id: 2, name: "Brand B" },
        { id: 3, name: "Brand C" }
    ];
    this._products = [
        { id: 1, name: "Goldfish", typeId: 1, brandId: 1, price: 5.99 },
        { id: 2, name: "Betta Fish", typeId: 1, brandId: 2, price: 7.99 },
        { id: 3, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
        { id: 4, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
        { id: 5, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
        { id: 6, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
        { id: 7, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
        { id: 8, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
        { id: 9, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
        { id: 10, name: "Coral Reef Kit", typeId: 2, brandId: 3, price: 29.99 },
    ];
    this._selectedType = {}
    this._selectedBrand = {}
    makeAutoObservable(this);
  }

  setTypes(types) {
    this._types = types;
  }
    get types() {
        return this._types;
    }
    setBrands(brands) {
        this._brands = brands;
    }
    get brands() {
        return this._brands;
    }
    setProducts(products) {
        this._products = products;
    }
    get products() {
        return this._products;
    }
    setSelectedType(type){
        this._selectedType = type
    }
    setSelectedBrand(brand){
        this._selectedBrand = brand
    }
    get types(){
        return this._types
    }
    get brands(){
        return this._brands
    }
    get products() { 
        return this._products
    }
    get selectedType() {
        return this._selectedType
    }
    get selectedBrand() {
        return this._selectedBrand
    }
}