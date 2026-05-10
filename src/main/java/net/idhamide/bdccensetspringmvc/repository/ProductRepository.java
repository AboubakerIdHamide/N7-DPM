package net.idhamide.bdccensetspringmvc.repository;

import net.idhamide.bdccensetspringmvc.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository <Product, Long>{

}
