package com.example.demo.controller;




import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.ApiResponse;
import com.example.demo.dto.ExpenseDto.CreateRequest;
import com.example.demo.dto.ExpenseDto.Response;
import com.example.demo.dto.ExpenseDto.SummaryResponse;
import com.example.demo.dto.ExpenseDto.UpdateRequest;
import com.example.demo.entity.Expense.Category;
import com.example.demo.service.ExpenseService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
public class ExpenseController {
    
    private final ExpenseService expenseService;

    // POST /api/expenses
    // Requires: Authorization: Bearer <token>
    // Body: { title, description, amount, category, date }
    @PostMapping
    public ResponseEntity<ApiResponse<Response>> createExpense(
            @Valid @RequestBody CreateRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        Response response = expenseService.createExpense(request, userDetails.getUsername());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Expense created successfully"));
    }

    // GET /api/expenses
    // Requires: Authorization: Bearer <token>
    @GetMapping
    public ResponseEntity<ApiResponse<List<Response>>> getAllExpenses(
            @AuthenticationPrincipal UserDetails userDetails) {

        List<Response> expenses = expenseService.getAllExpenses(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(expenses, "Expenses fetched successfully"));
    }

    // GET /api/expenses/{id}
    // Requires: Authorization: Bearer <token>
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Response>> getExpenseById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        Response response = expenseService.getExpenseById(id, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response, "Expense fetched successfully"));
    }

    // PUT /api/expenses/{id}
    // Requires: Authorization: Bearer <token>
    // Body: { title?, description?, amount?, category?, date? }
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Response>> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        Response response = expenseService.updateExpense(id, request, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response, "Expense updated successfully"));
    }

    // DELETE /api/expenses/{id}
    // Requires: Authorization: Bearer <token>
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteExpense(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        expenseService.deleteExpense(id, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(null, "Expense deleted successfully"));
    }

    // GET /api/expenses/summary
    // Requires: Authorization: Bearer <token>
    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<SummaryResponse>> getSummary(
            @AuthenticationPrincipal UserDetails userDetails) {

        SummaryResponse summary = expenseService.getSummary(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(summary, "Summary fetched successfully"));
    }

    // GET /api/expenses/category/{category}
    // Requires: Authorization: Bearer <token>
    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<Response>>> getByCategory(
            @PathVariable Category category,
            @AuthenticationPrincipal UserDetails userDetails) {

        List<Response> expenses = expenseService.getExpensesByCategory(
                category, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(expenses, "Expenses fetched by category"));
    }

    // GET /api/expenses/date-range?startDate=2024-01-01&endDate=2024-01-31
    // Requires: Authorization: Bearer <token>
    @GetMapping("/date-range")
    public ResponseEntity<ApiResponse<List<Response>>> getByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @AuthenticationPrincipal UserDetails userDetails) {

        List<Response> expenses = expenseService.getExpensesByDateRange(
                startDate, endDate, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(expenses, "Expenses fetched by date range"));
    }
}
