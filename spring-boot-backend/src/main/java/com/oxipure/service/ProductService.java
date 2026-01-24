package com.oxipure.service;

import com.oxipure.dto.ProductDto;
import com.oxipure.entity.Product;
import com.oxipure.entity.ProductCategory;
import com.oxipure.exception.ResourceNotFoundException;
import com.oxipure.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public Page<ProductDto> getAllProducts(Pageable pageable) {
        return productRepository.findByActiveTrue(pageable)
                .map(ProductDto::fromEntity);
    }

    public ProductDto getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return ProductDto.fromEntity(product);
    }

    public ProductDto getProductByModel(String model) {
        Product product = productRepository.findByModel(model)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with model: " + model));
        return ProductDto.fromEntity(product);
    }

    public Page<ProductDto> getProductsByCategory(ProductCategory category, Pageable pageable) {
        return productRepository.findByCategoryAndActiveTrue(category, pageable)
                .map(ProductDto::fromEntity);
    }

    public List<ProductDto> getFeaturedProducts() {
        return productRepository.findByFeaturedTrueAndActiveTrue()
                .stream()
                .map(ProductDto::fromEntity)
                .collect(Collectors.toList());
    }

    public List<ProductDto> getBestSellerProducts() {
        return productRepository.findByBestSellerTrueAndActiveTrue()
                .stream()
                .map(ProductDto::fromEntity)
                .collect(Collectors.toList());
    }

    public Page<ProductDto> searchProducts(String query, Pageable pageable) {
        return productRepository.searchProducts(query, pageable)
                .map(ProductDto::fromEntity);
    }

    public Page<ProductDto> getProductsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable) {
        return productRepository.findByPriceRange(minPrice, maxPrice, pageable)
                .map(ProductDto::fromEntity);
    }

    public List<ProductDto> getTopRatedProducts(int limit) {
        return productRepository.findTopRatedProducts(Pageable.ofSize(limit))
                .stream()
                .map(ProductDto::fromEntity)
                .collect(Collectors.toList());
    }

    public List<ProductCategory> getActiveCategories() {
        return productRepository.findActiveCategories();
    }

    @Transactional
    public ProductDto createProduct(Product product) {
        Product savedProduct = productRepository.save(product);
        return ProductDto.fromEntity(savedProduct);
    }

    @Transactional
    public ProductDto updateProduct(Long id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        product.setName(productDetails.getName());
        product.setModel(productDetails.getModel());
        product.setDescription(productDetails.getDescription());
        product.setShortDescription(productDetails.getShortDescription());
        product.setPrice(productDetails.getPrice());
        product.setOriginalPrice(productDetails.getOriginalPrice());
        product.setImageUrl(productDetails.getImageUrl());
        product.setAdditionalImages(productDetails.getAdditionalImages());
        product.setTechnology(productDetails.getTechnology());
        product.setFiltrationStages(productDetails.getFiltrationStages());
        product.setCapacity(productDetails.getCapacity());
        product.setTankCapacity(productDetails.getTankCapacity());
        product.setTdsCapacity(productDetails.getTdsCapacity());
        product.setPowerConsumption(productDetails.getPowerConsumption());
        product.setWarranty(productDetails.getWarranty());
        product.setFeatures(productDetails.getFeatures());
        product.setCategory(productDetails.getCategory());
        product.setFeatured(productDetails.isFeatured());
        product.setBestSeller(productDetails.isBestSeller());
        product.setStockQuantity(productDetails.getStockQuantity());

        Product updatedProduct = productRepository.save(product);
        return ProductDto.fromEntity(updatedProduct);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        product.setActive(false);
        productRepository.save(product);
    }
}
