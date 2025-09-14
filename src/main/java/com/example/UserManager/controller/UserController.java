package com.example.UserManager.controller;

import com.example.UserManager.model.User;
import com.example.UserManager.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {

private final UserRepository repository;

public UserController(UserRepository repository){
    this.repository = repository;
}

@PostMapping
public User createUser(@RequestBody User user){
    return repository.save(user);
}
@GetMapping
public List<User>getUsuario(){
    return  repository.findAll();
}

@GetMapping("/{id}")
    public User BuscarId(@PathVariable Long id){
    return repository.findById(id).orElse(null);
}

@PutMapping("/{id}")
    public User atualizar(@PathVariable Long id, @RequestBody User userData){
    return  repository.findById(id).map(user -> {
        user.setName(userData.getName());
        user.setEmail(userData.getEmail());
        user.setTelefone(userData.getTelefone());

        return  repository.save(user);
    }).orElse(null);
}

    @DeleteMapping("/{id}")
    public void deletarUsuario(@PathVariable Long id) {
        repository.deleteById(id);
    }




}
