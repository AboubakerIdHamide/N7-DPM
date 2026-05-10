package net.idhamide.bdccensetspringmvc;

import net.idhamide.bdccensetspringmvc.entities.Product;
import net.idhamide.bdccensetspringmvc.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.security.autoconfigure.SecurityAutoConfiguration;
import org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration;
import org.springframework.context.annotation.Bean;

@SpringBootApplication(exclude = {SecurityAutoConfiguration.class,  UserDetailsServiceAutoConfiguration.class})
public class BdccEnsetSpringMvcApplication {

    public static void main(String[] args) {
        SpringApplication.run(BdccEnsetSpringMvcApplication.class, args);
    }

    @Bean
    public CommandLineRunner start(ProductRepository productReppppositor, ProductRepository productRepository){
        return args -> {
            productRepository.save(Product.builder().name("Laptop ThinkPad").price(6100).quantity(20).build());
            productRepository.save(Product.builder().name("IPhone 17").price(11000).quantity(30).build());
            productRepository.save(Product.builder().name("Mac Studio").price(6100).quantity(2).build());
            productRepository.findAll().forEach(p->{
                System.out.println(p.toString());
            });
        };
    }
}
